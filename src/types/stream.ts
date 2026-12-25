// Shapes of the data exchanged between the app and our Stream API routes

export type StreamTokenResponse = {
  apiKey: string;
  token: string;
  user: { id: string; name: string; image?: string };
};

export type StreamCallRequest = {
  lessonId: string;
  languageId: string;
};

export type StreamCallResponse = {
  callType: string;
  callId: string;
};

export type AgentStartRequest = {
  callId: string;
};

export type AgentStartResponse = {
  sessionId: string;
};

export type AgentStopRequest = AgentStartRequest & AgentStartResponse;

// The words of the current turn, per speaker. Each caption event carries one speaker's text so far.
export type Captions = {
  teacher: string;
  learner: string;
};

export type CaptionEvent = {
  type: string;
  speaker: keyof Captions;
  text: string;
};
