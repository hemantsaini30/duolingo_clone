// SERVER ONLY. Talks to the Vision Agent server, which has no authentication of its own,
// so only our API routes may call it.
import { LESSON_CALL_TYPE } from "@/constants/call";
import { getStreamServer } from "@/lib/streamServer";

const AGENT_URL = process.env.VISION_AGENT_URL || "http://127.0.0.1:8000";

// Ids end up in the agent server's URL, so only letters, numbers, "-" and "_" are allowed
export function isValidId(id: unknown): id is string {
  return typeof id === "string" && /^[\w-]+$/.test(id);
}

// Learners may only control the teacher of a lesson call they created
export async function ownsCall(userId: string, callId: string) {
  const { stream } = getStreamServer();
  const { call } = await stream.video.call(LESSON_CALL_TYPE, callId).get();

  return call.created_by.id === userId;
}

export async function fetchAgentServer(path: string, init: RequestInit) {
  try {
    return await fetch(`${AGENT_URL}${path}`, { ...init, signal: AbortSignal.timeout(15_000) });
  } catch {
    throw new Error("The AI teacher server is not running");
  }
}
