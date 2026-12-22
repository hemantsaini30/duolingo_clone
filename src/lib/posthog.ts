import Constants from "expo-constants";
import PostHog from "posthog-react-native";

// Read the project token optionally from the app.config.js extras. PostHog is never
// constructed with a placeholder token, so a missing token keeps the app running.
const rawProjectToken = Constants.expoConfig?.extra?.posthogProjectToken as
  | string
  | undefined;
const token = rawProjectToken?.trim() || undefined;
const rawHost = Constants.expoConfig?.extra?.posthogHost as string | undefined;
const host = rawHost?.trim() || "https://us.i.posthog.com";

if (!token && __DEV__) {
  console.error(
    "POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once POSTHOG_PROJECT_TOKEN is configured",
  );
}

// PostHog client for the whole app. It is null when POSTHOG_PROJECT_TOKEN is not set,
// so call sites use optional chaining: posthog?.capture(...)
export const posthog: PostHog | null = token
  ? new PostHog(token, {
      host,
      captureAppLifecycleEvents: true,
    })
  : null;

if (posthog && __DEV__) {
  posthog.debug(true);
}
