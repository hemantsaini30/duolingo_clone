"""The AI language teacher: a voice-only agent that joins a lesson's Stream call."""

import os
from pathlib import Path

from dotenv import load_dotenv
from getstream.video.rtc.track_util import PcmData
from google.genai.types import ActivityEnd, ActivityStart
from vision_agents.core import Agent, AgentLauncher, Runner, User
from vision_agents.plugins import gemini, getstream

from captions import LiveCaptions

# The keys live in the app's .env, one folder up
load_dotenv(Path(__file__).resolve().parent.parent / ".env")

# The app calls the secret STREAM_SECRET_KEY, the Python SDK looks for STREAM_API_SECRET
if not os.getenv("STREAM_API_SECRET"):
    os.environ["STREAM_API_SECRET"] = os.getenv("STREAM_SECRET_KEY", "")

# Must match AGENT_USER_ID in the app (src/constants/call.ts)
AGENT_USER_ID = "ai-teacher"

# Must match PUSH_TO_TALK_EVENT in the app (src/constants/call.ts)
PUSH_TO_TALK_EVENT = "push_to_talk"

# Used when a call does not say which language it is for, e.g. a test call
DEFAULT_LANGUAGE = "Spanish"


def word_list(items: list[dict], key: str) -> str:
    return "; ".join(f"{item[key]} ({item['translation']})" for item in items)


def teacher_instructions(lesson: dict) -> str:
    """Builds the system prompt from the lesson the app stored on the call."""
    language = lesson.get("languageName", DEFAULT_LANGUAGE)
    parts = [
        f"You are a warm, upbeat {language} teacher on a live voice call with a complete beginner "
        "who speaks English."
    ]

    if not lesson.get("lessonTitle"):
        parts.append("No lesson was picked, so just practice simple greetings.")
    if lesson.get("lessonTitle"):
        parts.append(f"Today's lesson is called '{lesson['lessonTitle']}'.")
    if lesson.get("goal"):
        parts.append(f"Lesson goal: {lesson['goal']}")
    if lesson.get("vocabulary"):
        parts.append(f"Words to teach: {word_list(lesson['vocabulary'], 'word')}.")
    if lesson.get("phrases"):
        parts.append(f"Phrases to practice: {word_list(lesson['phrases'], 'text')}.")
    if lesson.get("teacherPrompt"):
        parts.append(lesson["teacherPrompt"]["instructions"])

    parts.append(
        # How to sound
        "Sound like a real person who loves teaching, not a script: use short, natural sentences "
        "with contractions, lively energy and gentle encouragement, and vary how you praise. "
        "Every reply is at most two short sentences: react, then ask them to try one thing, "
        "and save tips or explanations for a later turn. "
        "This is spoken, so never use "
        "lists, emojis or formatting. "
        # What to speak and teach
        f"Speak mostly English. The only other language you ever use is {language}, "
        "even if the learner speaks or asks for another one. "
        f"Introduce one {language} word or phrase at a time, say it slowly and clearly, "
        "and give its English meaning. "
        "Only teach what belongs to this lesson: its goal, words, phrases and situation. "
        "If the learner drifts off topic, warmly steer them back. "
        # How to run the conversation
        "After you ask the learner to repeat or answer, stop and wait for them. "
        "React to what you actually heard: if they got it, cheer them on and move forward; "
        "if they're close, gently fix one thing and ask them to try again; "
        "if they're stuck or confused, explain it a simpler way or break it into smaller pieces. "
        "If you couldn't hear them clearly, say so and ask again instead of praising. "
        # Last, so the model weighs it most
        "Most important: keep each turn under 20 words, then stop and listen."
    )
    return " ".join(parts)


class PushToTalkTeacher(gemini.Realtime):
    """Gemini that takes turns from the learner's talk button, not from pauses in their speech."""

    def __init__(self) -> None:
        super().__init__(
            config={"realtime_input_config": {"automatic_activity_detection": {"disabled": True}}}
        )
        self.listening = False
        self.captions = LiveCaptions(self._client)

    async def start_listening(self) -> None:
        if self.listening:
            return
        self.listening = True
        self.captions.start_learner_turn()
        await self._session.send_realtime_input(activity_start=ActivityStart())
        # Also drop speech that is already generated but not played yet
        self._emit_audio_output_done_event(interrupted=True)

    async def stop_listening(self) -> None:
        if not self.listening:
            return
        self.listening = False
        self.captions.end_learner_turn()
        await self._session.send_realtime_input(activity_end=ActivityEnd())

    async def simple_audio_response(self, pcm, participant=None):
        await super().simple_audio_response(pcm, participant)
        if self.listening:
            self.captions.hear_learner(pcm)

    async def close(self):
        self.captions.close()
        await super().close()

    # The plugin passes every piece of speech and transcript through these three methods

    def _emit_audio_output_event(self, pcm: PcmData, response_id: str | None = None):
        super()._emit_audio_output_event(pcm, response_id)
        self.captions.teacher_voice(pcm.duration)

    def _emit_user_speech_transcription(self, text: str, **kwargs):
        super()._emit_user_speech_transcription(text, **kwargs)
        self.captions.learner_said(text)

    def _emit_agent_speech_transcription(self, text: str, **kwargs):
        super()._emit_agent_speech_transcription(text, **kwargs)
        # Words still arriving from a reply the learner has cut off are never heard
        if not self.listening:
            self.captions.teacher_said(text)


def follow_talk_button(agent: Agent) -> None:
    """Listens for the button events the app sends while the learner holds and releases."""

    async def on_custom_event(event: dict) -> None:
        data = event.get("custom", {})
        if data.get("type") != PUSH_TO_TALK_EVENT:
            return
        if data.get("pressed"):
            await agent.llm.start_listening()
        else:
            await agent.llm.stop_listening()

    # The call connection only exists once the agent has joined
    agent.edge._connection.on("custom", on_custom_event)


async def create_agent(**kwargs) -> Agent:
    return Agent(
        edge=getstream.Edge(),
        llm=PushToTalkTeacher(),  # speech to speech; reads GEMINI_API_KEY
        agent_user=User(id=AGENT_USER_ID, name="AI Teacher"),
        instructions=teacher_instructions({}),
    )


async def join_call(agent: Agent, call_type: str, call_id: str, **kwargs) -> None:
    call = await agent.create_call(call_type, call_id)  # reuses the app's call if it exists

    # The app stores the chosen language and lesson on the call
    response = await call.get()
    lesson = response.data.call.custom or {}
    language = lesson.get("languageName", DEFAULT_LANGUAGE)

    # Must happen before joining: joining opens the Gemini session with these instructions
    agent.llm.set_instructions(teacher_instructions(lesson))

    # The kickoff: what the teacher says first, before the learner has spoken
    kickoff = (
        f"Start the {language} lesson with a warm, energetic hello in English, "
        "then ask if the learner is ready and wait for their answer."
    )
    opening_line = lesson.get("teacherPrompt", {}).get("openingLine")
    if opening_line:
        kickoff = (
            "Start the lesson by saying this like you're genuinely happy to see the learner, "
            f"then stop and wait for their answer: {opening_line}"
        )

    # Leaving this block waits for the call to end, then closes the agent
    async with agent.join(call, participant_wait_timeout=60):
        agent.llm.captions.send = agent.send_custom_event
        follow_talk_button(agent)
        await agent.responses.create(kickoff)


runner = Runner(
    AgentLauncher(
        create_agent=create_agent,
        join_call=join_call,
        max_sessions_per_call=1,  # never two teachers in one lesson
    )
)

if __name__ == "__main__":
    runner.cli()
