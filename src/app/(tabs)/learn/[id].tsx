import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CallStatus, { callStatusLabels } from "@/components/CallStatus";
import LessonDetails from "@/components/LessonDetails";
import LiveCaptions from "@/components/LiveCaptions";
import TalkButton, { type TalkButtonMode } from "@/components/TalkButton";
import { images } from "@/constants/images";
import { getLanguageById } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { useLessonCall } from "@/hooks/useLessonCall";
import { useLessonTracking } from "@/hooks/useLessonTracking";
import { useLanguageStore } from "@/store/languageStore";
import { useProgressStore } from "@/store/progressStore";
import { colors } from "@/theme";

// Sample feedback until the AI teacher can rate the learner
const feedback = [
  { title: "Speaking", value: "Excellent", color: "text-[#4CB82F]" },
  { title: "Pronunciation", value: "Great", color: "text-[#2F7BF6]" },
  { title: "Grammar", value: "Good", color: "text-lingua-deep-purple" },
];

// Smallest height of the teacher area, so nothing gets squeezed on short screens
const MIN_STAGE_HEIGHT = 540;

export default function AudioLesson() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useUser();
  const { id } = useLocalSearchParams<{ id: string }>();
  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguage);
  const streak = useProgressStore((state) => state.streak);

  const [visibleHeight, setVisibleHeight] = useState(0);

  const lesson = getLessonById(id);
  const language = lesson ? getLanguageById(lesson.languageId) : undefined;
  const call = useLessonCall(lesson);
  const inCall = call.status === "connecting" || call.status === "joined" || call.status === "reconnecting";

  // The learner can talk once both they and the teacher are in the call
  const talkMode: TalkButtonMode = !inCall
    ? "start"
    : call.status !== "joined" || call.teacherStatus !== "connected"
      ? "waiting"
      : call.talk === "idle"
        ? "ready"
        : call.talk;

  // Unknown lesson, or the learner switched to another language since opening it
  const isUnavailable = !lesson || !language || lesson.languageId !== selectedLanguageId;
  useLessonTracking(isUnavailable ? undefined : lesson);

  if (isUnavailable) {
    return <Redirect href="/learn" />;
  }

  // Goes back to the lesson list, however the lesson was opened
  const leaveLesson = () => router.dismissTo("/learn");

  const endCall = () => {
    call.end();
    leaveLesson();
  };

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      {/* Header: back, session status, shortcuts and end call */}
      <View className="h-[68px] flex-row items-center pl-[10px] pr-4">
        <TouchableOpacity activeOpacity={0.7} hitSlop={12} accessibilityLabel="Back to lessons" onPress={leaveLesson}>
          <Image source={images.iconBack} style={styles.back} />
        </TouchableOpacity>
        <View className="ml-[14px] flex-1">
          <Text className="font-poppins-semibold text-[18px] leading-[26px] text-text-primary">AI Teacher</Text>
          <View className="flex-row items-center">
            <View className={`h-[10px] w-[10px] rounded-full ${callStatusLabels[call.status].dot}`} />
            <Text className="ml-1.5 font-poppins text-[14px] leading-[22px] text-text-secondary">
              {call.status === "idle" ? "Online" : callStatusLabels[call.status].text}
            </Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <View className="lesson-header__button" accessibilityLabel={`${streak} day streak`}>
            <Text className="font-poppins-semibold text-[15px] text-text-primary">{streak}</Text>
          </View>
          <View className="lesson-header__button">
            <Image source={images.iconBell} tintColor={colors.textPrimary} style={styles.headerIcon} />
          </View>
          {inCall && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={endCall}
              accessibilityRole="button"
              accessibilityLabel="End call"
              className="lesson-header__button lesson-header__button--end"
            >
              <Image source={images.iconPhoneEnd} style={styles.endIcon} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View className="flex-1" onLayout={(event) => setVisibleHeight(event.nativeEvent.layout.height)}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          // Scrolling would steal the finger from the talk button
          scrollEnabled={call.talk === "idle"}
        >
          {/* Teacher preview with the audio controls and feedback on top */}
          <View
            className="mx-1 overflow-hidden rounded-[22px]"
            style={{ height: Math.max(visibleHeight, MIN_STAGE_HEIGHT) }}
          >
            <Image source={images.teacherRoom} style={styles.fill} contentFit="cover" />

            <View className="flex-1">
              <Image source={images.mascotAuth} style={styles.mascot} contentFit="contain" contentPosition="bottom" />
              <CallStatus
                status={call.status}
                teacherStatus={call.teacherStatus}
                error={call.error}
                name={user?.firstName ?? "You"}
                imageUrl={user?.imageUrl}
              />
            </View>

            <LiveCaptions
              // Before the call, the bubble previews how the teacher will open the lesson
              teacherText={inCall ? call.captions.teacher || "…" : lesson.teacherPrompt.openingLine}
              learnerText={call.captions.learner || (call.talk === "idle" ? "" : "…")}
            />
            <View className="bg-linear-to-b from-[#A5A1A6]/80 to-[#A5A1A6]">
              <View className="items-center">
                <TalkButton
                  mode={talkMode}
                  onStart={call.start}
                  onPressIn={call.startTalking}
                  onPressOut={call.stopTalking}
                />
              </View>
            </View>
            <View className="bg-linear-to-b from-[#A5A1A6] to-[#F4F4F7] pb-4 pt-4">
              <View className="feedback">
                {feedback.map(({ title, value, color }, index) => (
                  <View
                    key={title}
                    className={index === 0 ? "feedback__column flex-1" : "feedback__column flex-1 border-l border-border"}
                  >
                    <Text className="feedback__title">{title}</Text>
                    <Text className={`feedback__value ${color}`}>{value}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <LessonDetails language={language} lesson={lesson} />
        </ScrollView>
      </View>
    </View>
  );
}

// ScrollView and expo-image need `style` (not className)
const styles = StyleSheet.create({
  back: { width: 24, height: 24 },
  headerIcon: { width: 20, height: 20 },
  endIcon: { width: 24, height: 24 },
  content: { paddingBottom: 16 },
  fill: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  mascot: { position: "absolute", top: 40, right: 40, bottom: -30, left: 0 },
});
