import { errorResponse, getStreamServer, getStreamUser, getUserId } from "@/lib/streamServer";
import type { StreamTokenResponse } from "@/types/stream";

// Creates a Stream user token for the signed in Clerk user
export async function POST(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return Response.json({ error: "Please sign in again" }, { status: 401 });

    const { apiKey, stream } = getStreamServer();
    const user = await getStreamUser(userId);
    await stream.upsertUsers([user]);

    const token = stream.generateUserToken({ user_id: userId, validity_in_seconds: 60 * 60 });

    return Response.json({ apiKey, token, user } satisfies StreamTokenResponse);
  } catch (error) {
    return errorResponse(error);
  }
}
