"""Live captions: what the teacher and the learner say, sent to the app while they are saying it."""

import asyncio
import logging
from collections.abc import Awaitable, Callable

from getstream.video.rtc.track_util import PcmData
from google import genai
from google.genai.types import ActivityStart, Blob

logger = logging.getLogger(__name__)

# Must match CAPTION_EVENT in the app (src/constants/call.ts)
CAPTION_EVENT = "caption"

# Gemini only transcribes the teacher's session after the button is released. This model
# transcribes while the learner is still speaking, so it is used to caption them live.
EARS_MODEL = "gemini-2.5-flash-native-audio-latest"
EARS_CONFIG = {
    "response_modalities": ["AUDIO"],
    "input_audio_transcription": {},
    "realtime_input_config": {"automatic_activity_detection": {"disabled": True}},
}

# A custom call event may hold 5KB, and a caption never needs that much
MAX_CAPTION_CHARS = 500


class LearnerEars:
    """A listen-only Gemini session that lives for one press of the talk button.

    It is never told that the learner finished, so it transcribes but never answers.
    """

    def __init__(self, client: genai.Client, on_text: Callable[[str], None]) -> None:
        # Audio spoken while the session is still connecting waits here
        self._audio: asyncio.Queue[bytes] = asyncio.Queue()
        self._task = asyncio.create_task(self._run(client, on_text))

    def hear(self, pcm: PcmData) -> None:
        self._audio.put_nowait(pcm.resample(16000, 1).samples.tobytes())

    def close(self) -> None:
        self._task.cancel()

    async def _run(self, client: genai.Client, on_text: Callable[[str], None]) -> None:
        try:
            async with client.aio.live.connect(model=EARS_MODEL, config=EARS_CONFIG) as session:
                await session.send_realtime_input(activity_start=ActivityStart())

                async def forward() -> None:
                    while True:
                        audio = await self._audio.get()
                        await session.send_realtime_input(audio=Blob(data=audio, mime_type="audio/pcm;rate=16000"))

                forwarding = asyncio.create_task(forward())
                try:
                    text = ""
                    async for message in session.receive():
                        content = message.server_content
                        if content and content.input_transcription and content.input_transcription.text:
                            text += content.input_transcription.text
                            on_text(text)
                finally:
                    forwarding.cancel()
        except Exception:
            # The lesson works without the preview: the teacher's session still captions the turn
            logger.warning("Could not caption the learner live", exc_info=True)


class LiveCaptions:
    """Collects the words of the current turn and sends them to the app."""

    def __init__(self, client: genai.Client) -> None:
        # Set once the agent is in the call
        self.send: Callable[[dict], Awaitable[None]] | None = None
        self._client = client
        self._ears: LearnerEars | None = None
        self._teacher_text = ""
        self._learner_text = ""
        # When the teacher's voice received so far will have finished playing
        self._voice_ends_at = 0.0
        self._pending_words: list[asyncio.TimerHandle] = []
        # The newest unsent caption of each speaker
        self._unsent: dict[str, str] = {}
        self._sending: asyncio.Task | None = None

    def start_learner_turn(self) -> None:
        self.close()
        self._teacher_text = ""
        self._learner_text = ""
        self._ears = LearnerEars(self._client, lambda text: self._show("learner", text))

    def hear_learner(self, pcm: PcmData) -> None:
        if self._ears:
            self._ears.hear(pcm)

    def end_learner_turn(self) -> None:
        if self._ears:
            self._ears.close()
            self._ears = None

    def learner_said(self, text: str) -> None:
        """The teacher's own transcript of the turn. It arrives after release and replaces the live one."""
        self._learner_text += text
        self._show("learner", self._learner_text)

    def teacher_voice(self, seconds: float) -> None:
        now = asyncio.get_running_loop().time()
        self._voice_ends_at = max(now, self._voice_ends_at) + seconds

    def teacher_said(self, text: str) -> None:
        # Gemini writes much faster than the voice plays, so hold each word until the voice gets there
        loop = asyncio.get_running_loop()
        self._pending_words.append(loop.call_at(self._voice_ends_at, self._add_teacher_words, text))

    def close(self) -> None:
        """Drops everything not shown yet, such as words the teacher was cut off before saying."""
        self.end_learner_turn()
        for word in self._pending_words:
            word.cancel()
        self._pending_words.clear()
        self._voice_ends_at = 0.0
        self._unsent.clear()

    def _add_teacher_words(self, text: str) -> None:
        self._teacher_text += text
        self._show("teacher", self._teacher_text)

    def _show(self, speaker: str, text: str) -> None:
        self._unsent[speaker] = text.strip()[-MAX_CAPTION_CHARS:]
        if self._sending is None or self._sending.done():
            self._sending = asyncio.create_task(self._send_unsent())

    async def _send_unsent(self) -> None:
        # One request at a time keeps captions in order. Words that arrive meanwhile are sent together.
        while self._unsent and self.send:
            speaker, text = self._unsent.popitem()
            try:
                await self.send({"type": CAPTION_EVENT, "speaker": speaker, "text": text})
            except Exception:
                logger.warning("Could not send a caption", exc_info=True)
