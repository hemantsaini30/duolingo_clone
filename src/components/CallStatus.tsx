import { Image } from "expo-image";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import type { LessonCallStatus } from "@/hooks/useLessonCall";
import type { TeacherStatus } from "@/hooks/useTeacherAgent";
import { colors } from "@/theme";

// Text and dot color for every state of the call
export const callStatusLabels: Record<LessonCallStatus, { text: string; dot: string }> = {
  idle: { text: "Ready to start", dot: "bg-[#58C232]" },
  connecting: { text: "Connecting…", dot: "bg-[#F5A623]" },
  joined: { text: "Joined", dot: "bg-[#58C232]" },
  reconnecting: { text: "Reconnecting…", dot: "bg-[#F5A623]" },
  ended: { text: "Call ended", dot: "bg-[#9A9DB5]" },
  error: { text: "Call failed", dot: "bg-[#EA4B46]" },
};

const teacherStatusLabels: Record<TeacherStatus, { text: string; dot: string }> = {
  idle: { text: "Teacher idle", dot: "bg-[#9A9DB5]" },
  connecting: { text: "Teacher connecting…", dot: "bg-[#F5A623]" },
  connected: { text: "Teacher connected", dot: "bg-[#58C232]" },
  failed: { text: "Teacher failed to join", dot: "bg-[#EA4B46]" },
};

type CallStatusProps = {
  status: LessonCallStatus;
  teacherStatus: TeacherStatus;
  error: string | null;
  name: string;
  imageUrl?: string;
};

// Card on the teacher area that shows who is in the lesson and how the call is doing
export default function CallStatus({ status, teacherStatus, error, name, imageUrl }: CallStatusProps) {
  const { text, dot } = callStatusLabels[status];
  const teacher = teacherStatusLabels[teacherStatus];
  const loading = status === "connecting" || status === "reconnecting";

  return (
    <View accessibilityLiveRegion="polite" className="call-status">
      <View className="flex-row items-center">
        {imageUrl && <Image source={imageUrl} style={styles.avatar} contentFit="cover" />}
        <View className="ml-2 flex-1">
          <Text numberOfLines={1} className="call-status__name">
            {name}
          </Text>
          <View className="flex-row items-center">
            {loading ? (
              <ActivityIndicator size="small" color={colors.textPrimary} style={styles.spinner} />
            ) : (
              <View className={`h-2 w-2 rounded-full ${dot}`} />
            )}
            <Text className="call-status__text">{text}</Text>
          </View>
        </View>
      </View>
      <View className="call-status__agent">
        <View className={`h-2 w-2 rounded-full ${teacher.dot}`} />
        <Text className="call-status__text">{teacher.text}</Text>
      </View>
      {status === "error" && error && <Text className="call-status__error">{error}</Text>}
    </View>
  );
}

// expo-image and the spinner size need `style` (not className)
const styles = StyleSheet.create({
  avatar: { width: 34, height: 34, borderRadius: 17 },
  spinner: { width: 12, height: 12, transform: [{ scale: 0.6 }] },
});
