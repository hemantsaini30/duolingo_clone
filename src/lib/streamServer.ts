// SERVER ONLY. Import this from API routes (`+api.ts`) and nowhere else, because it reads secret keys.
import { createClerkClient, verifyToken } from "@clerk/backend";
import { StreamClient } from "@stream-io/node-sdk";

// Expo only allows `process.env.NAME` written out, so the value is passed in
function requireEnv(value: string | undefined, name: string) {
  if (!value) {
    throw new Error(`Add ${name} to the .env file and restart the dev server`);
  }
  return value;
}

export function getStreamServer() {
  const apiKey = requireEnv(process.env.STREAM_API_KEY, "STREAM_API_KEY");
  return { apiKey, stream: new StreamClient(apiKey, requireEnv(process.env.STREAM_SECRET_KEY, "STREAM_SECRET_KEY")) };
}

// Who is calling? The app sends the Clerk session token, and we trust only what that token says.
// Returns null when the request is not signed in.
export async function getUserId(request: Request) {
  const secretKey = requireEnv(process.env.CLERK_SECRET_KEY, "CLERK_SECRET_KEY");
  const token = request.headers.get("Authorization")?.replace("Bearer ", "");
  if (!token) return null;

  try {
    const { sub } = await verifyToken(token, { secretKey });
    return sub;
  } catch {
    return null;
  }
}

export async function getStreamUser(userId: string) {
  const clerk = createClerkClient({ secretKey: requireEnv(process.env.CLERK_SECRET_KEY, "CLERK_SECRET_KEY") });
  const user = await clerk.users.getUser(userId);

  return { id: userId, name: user.firstName ?? "Learner", image: user.imageUrl };
}

export function errorResponse(error: unknown) {
  console.error(error);
  const message = error instanceof Error ? error.message : "Something went wrong";
  // Details can help during development, but should not leak in production
  return Response.json({ error: __DEV__ ? message : "Something went wrong" }, { status: 500 });
}
