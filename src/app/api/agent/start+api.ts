import { LESSON_CALL_TYPE } from "@/constants/call";
import { fetchAgentServer, isValidId, ownsCall } from "@/lib/agentServer";
import { errorResponse, getUserId } from "@/lib/streamServer";
import type { AgentStartRequest, AgentStartResponse } from "@/types/stream";

// Sends the AI teacher into the learner's lesson call
export async function POST(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return Response.json({ error: "Please sign in again" }, { status: 401 });

    const { callId } = (await request.json()) as AgentStartRequest;
    if (!isValidId(callId) || !(await ownsCall(userId, callId))) {
      return Response.json({ error: "Call not found" }, { status: 404 });
    }

    const response = await fetchAgentServer(`/calls/${callId}/sessions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ call_type: LESSON_CALL_TYPE }),
    });
    if (!response.ok) throw new Error(`The AI teacher could not start (${response.status})`);

    const session = (await response.json()) as { session_id: string };
    return Response.json({ sessionId: session.session_id } satisfies AgentStartResponse);
  } catch (error) {
    return errorResponse(error);
  }
}
