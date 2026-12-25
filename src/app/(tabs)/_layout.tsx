import { Tabs } from "expo-router/js-tabs";

import TabBar from "@/components/TabBar";

// The JS tabs let us replace the default tab bar with our own animated one
export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      {/* Leaving the tab closes the open lesson, so Learn always starts at the lesson list */}
      <Tabs.Screen name="learn" options={{ title: "Learn", popToTopOnBlur: true }} />
      <Tabs.Screen name="ai-teacher" options={{ title: "AI Teacher" }} />
      <Tabs.Screen name="chat" options={{ title: "Chat" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
