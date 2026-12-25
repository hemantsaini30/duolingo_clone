import { StreamVideoClient } from "@stream-io/video-react-native-sdk";

import type { StreamTokenResponse } from "@/types/stream";

type GetClerkToken = () => Promise<string | null>;

// Calls one of our API routes as the signed in user
export async function postToApi<T>(path: string, getToken: GetClerkToken, body?: object): Promise<T> {
  const response = await fetch(path, {
    method: "POST",
    headers: { Authorization: `Bearer ${await getToken()}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error ?? "The server request failed");
  }
  return data as T;
}

// One Stream client for the whole app session. It is created on the first call and reused afterwards.
let client: StreamVideoClient | null = null;

export async function getStreamClient(getToken: GetClerkToken) {
  if (client) return client;

  const fetchToken = () => postToApi<StreamTokenResponse>("/api/stream/token", getToken);
  const { apiKey, token, user } = await fetchToken();

  client = StreamVideoClient.getOrCreateInstance({
    apiKey,
    user,
    token,
    // Stream calls this when the token expires
    tokenProvider: async () => (await fetchToken()).token,
  });
  return client;
}

// Call on sign out, so the next user does not reuse this connection
export async function disconnectStreamClient() {
  const current = client;
  client = null;
  await current?.disconnectUser().catch(() => {});
}
