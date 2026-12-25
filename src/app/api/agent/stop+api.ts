import { fetchAgentServer, isValidId, ownsCall } from "@/lib/agentServer";
import { errorResponse, getUserId } from "@/lib/streamServer";
import type { AgentStopRequest } from "@/types/stream";

// Removes the AI teacher from the learner's lesson call
export async function POST(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return Response.json({ error: "Please sign in again" }, { status: 401 });

    const { callId, sessionId } = (await request.json()) as AgentStopRequest;
    if (!isValidId(callId) || !isValidId(sessionId) || !(await ownsCall(userId, callId))) {
      return Response.json({ error: "Call not found" }, { status: 404 });
    }

    const response = await fetchAgentServer(`/calls/${callId}/sessions/${sessionId}`, { method: "DELETE" });
    // 404 means the teacher already left, which is what we wanted
    if (!response.ok && response.status !== 404) {
      throw new Error(`The AI teacher could not stop (${response.status})`);
    }

    return Response.json({ stopped: true });
  } catch (error) {
    return errorResponse(error);
  }
}
