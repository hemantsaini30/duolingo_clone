import { Stack } from "expo-router";

// The lesson screen lives inside the Learn tab, so the bottom tab bar stays visible
export const unstable_settings = { initialRouteName: "index" };

export default function LearnLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
