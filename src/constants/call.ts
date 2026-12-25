// Shared by the app and the API routes

// An audio room: everyone is a listener unless their role allows speaking
export const LESSON_CALL_TYPE = "audio_room";

// The Stream user id of the AI teacher. Must match `vision-agent/main.py`.
export const AGENT_USER_ID = "ai-teacher";

// Custom call event that tells the AI teacher the learner is holding the talk button.
// Must match `vision-agent/main.py`.
export const PUSH_TO_TALK_EVENT = "push_to_talk";

// Custom call event the AI teacher sends with what is being said.
// Must match `vision-agent/captions.py`.
export const CAPTION_EVENT = "caption";
