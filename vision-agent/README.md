# AI teacher (Vision Agent)

A voice-only teacher: Gemini Live for speech, Stream Edge for the call.

## Keys

Read from the `.env` in the project root:

- `STREAM_API_KEY`
- `STREAM_SECRET_KEY` (or `STREAM_API_SECRET`)
- `GEMINI_API_KEY`

## Setup (Windows PowerShell, Python 3.10+)

```powershell
cd vision-agent
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
```

## Talk to the teacher in the browser

```powershell
.venv\Scripts\python main.py run --call-type default
```

A demo page opens. Join it, allow the microphone, and the teacher greets you. The page has no talk button,
so the teacher will not answer you there. Use the app to have a conversation.

## Run as a server (for the app)

```powershell
.venv\Scripts\python main.py serve
```

- `GET http://127.0.0.1:8000/ready` says when it can take calls.
- `POST http://127.0.0.1:8000/calls/{call_id}/sessions` with `{"call_type": "audio_room"}` sends a teacher into that call.
- `DELETE http://127.0.0.1:8000/calls/{call_id}/sessions/{session_id}` removes it.

The app does this through its own API routes (`src/app/api/agent/`). Start this server and `npm start` side by side. Set `VISION_AGENT_URL` in `.env` if the server runs somewhere else.

The lesson (title, goal, vocabulary, phrases and teacher prompt) comes from the call's custom data.

## Push to talk

The teacher only listens while the learner holds the talk button. The app sends a custom call event
`{"type": "push_to_talk", "pressed": true | false}`, and the agent turns it into Gemini's activity start and end.

## Live captions

The agent sends custom call events `{"type": "caption", "speaker": "teacher" | "learner", "text": ...}`. The text is
everything that speaker has said in the current turn. The code is in `captions.py`.

- **Teacher:** Gemini writes the transcript much faster than the voice plays, so each word is held until the voice gets there.
- **Learner:** the teacher's session only transcribes after the button is released. While it is held, a second,
  listen-only Gemini session (`gemini-2.5-flash-native-audio-latest`) captions the learner. This sends their audio
  to Gemini twice.

The server has no authentication of its own. Keep it on `127.0.0.1` and let only the app's server code call it.
