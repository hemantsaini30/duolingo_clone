import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Redirect, useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, type ScrollViewInstance } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import CallControl from "@/components/CallControl";
import LessonDetails from "@/components/LessonDetails";
import { images } from "@/constants/images";
import { getLanguageById } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { useLanguageStore } from "@/store/languageStore";
import { useProgressStore } from "@/store/progressStore";
import { colors } from "@/theme";
import type { Phrase } from "@/types/learning";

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
  const scrollRef = useRef<ScrollViewInstance>(null);
  const { id } = useLocalSearchParams<{ id: string }>();
  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguage);
  const streak = useProgressStore((state) => state.streak);

  // UI only for now: the audio connection comes later
  const [micOn, setMicOn] = useState(true);
  const [subtitlesOn, setSubtitlesOn] = useState(true);
  const [previewOn, setPreviewOn] = useState(true);
  const [phrase, setPhrase] = useState<Phrase | null>(null);
  const [visibleHeight, setVisibleHeight] = useState(0);

  const lesson = getLessonById(id);
  const language = lesson ? getLanguageById(lesson.languageId) : undefined;

  // Unknown lesson, or the learner switched to another language since opening it
  if (!lesson || !language || lesson.languageId !== selectedLanguageId) {
    return <Redirect href="/learn" />;
  }

  const leaveLesson = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/learn");
    }
  };

  const showPhrase = (nextPhrase: Phrase) => {
    setPhrase(nextPhrase);
    setSubtitlesOn(true);
    scrollRef.current?.scrollTo({ y: 0 });
  };

  return (
    <View className="flex-1 bg-background" style={{ paddingTop: insets.top }}>
      {/* Header: back, session status and shortcuts */}
      <View className="h-[68px] flex-row items-center pl-[10px] pr-4">
        <TouchableOpacity activeOpacity={0.7} hitSlop={12} accessibilityLabel="Back to lessons" onPress={leaveLesson}>
          <Image source={images.iconBack} style={styles.back} />
        </TouchableOpacity>
        <View className="ml-[14px] flex-1">
          <Text className="font-poppins-semibold text-[18px] leading-[26px] text-text-primary">AI Teacher</Text>
          <View className="flex-row items-center">
            <View className="h-[10px] w-[10px] rounded-full bg-[#58C232]" />
            <Text className="ml-1.5 font-poppins text-[14px] leading-[22px] text-text-secondary">Online</Text>
          </View>
        </View>
        <View className="flex-row gap-2">
          <View className="lesson-header__button">
            <Image source={images.iconVideo} tintColor={colors.textPrimary} style={styles.headerIcon} />
          </View>
          <View className="lesson-header__button" accessibilityLabel={`${streak} day streak`}>
            <Text className="font-poppins-semibold text-[15px] text-text-primary">{streak}</Text>
          </View>
          <View className="lesson-header__button">
            <Image source={images.iconBell} tintColor={colors.textPrimary} style={styles.headerIcon} />
          </View>
        </View>
      </View>

      <View className="flex-1" onLayout={(event) => setVisibleHeight(event.nativeEvent.layout.height)}>
        <ScrollView ref={scrollRef} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Teacher preview with the audio controls and feedback on top */}
          <View
            className="mx-1 overflow-hidden rounded-[22px]"
            style={{ height: Math.max(visibleHeight, MIN_STAGE_HEIGHT) }}
          >
            <Image source={images.teacherRoom} style={styles.fill} contentFit="cover" />

            <View className="flex-1">
              <Image source={images.mascotAuth} style={styles.mascot} contentFit="contain" contentPosition="bottom" />
              {previewOn && user?.imageUrl && (
                <Image source={user.imageUrl} style={styles.preview} contentFit="cover" accessibilityLabel="You" />
              )}
            </View>

            {/* Teacher response bubble. The subtitles button shows and hides it. */}
            {subtitlesOn && (
              <View className="-mt-[26px] ml-[62px] mr-[62px]">
                <View className="flex-row items-center rounded-[16px] bg-background py-3 pl-[18px] pr-4 shadow-sm">
                  <View className="flex-1 pr-2">
                    <Text className="font-poppins text-[16px] leading-[26px] text-text-primary">
                      {phrase ? phrase.text : lesson.teacherPrompt.openingLine}
                    </Text>
                    {phrase && (
                      <Text className="font-poppins text-[16px] leading-[26px] text-text-primary">
                        {phrase.translation}
                      </Text>
                    )}
                  </View>
                  <Image source={images.iconSpeaker} style={styles.speaker} />
                </View>
                <View style={styles.bubbleTail} />
              </View>
            )}

            {/* Grey fade behind the controls and the feedback card */}
            <View className="h-[44px] bg-linear-to-b from-transparent to-[#A5A1A6]/80" />
            <View className="bg-linear-to-b from-[#A5A1A6]/80 to-[#A5A1A6]">
              <View className="flex-row justify-around px-2">
                <CallControl
                  label="Camera"
                  icon={images.iconVideo}
                  iconColor={colors.textPrimary}
                  selected={previewOn}
                  onPress={() => setPreviewOn(!previewOn)}
                />
                <CallControl
                  label="Mic"
                  icon={micOn ? images.iconMic : images.iconMicOff}
                  selected={micOn}
                  onPress={() => setMicOn(!micOn)}
                />
                <CallControl
                  label="Subtitles"
                  icon={images.iconSubtitles}
                  selected={subtitlesOn}
                  onPress={() => setSubtitlesOn(!subtitlesOn)}
                />
                <CallControl label="End Call" icon={images.iconPhoneEnd} variant="end" onPress={leaveLesson} />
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

          <LessonDetails language={language} lesson={lesson} onPhrasePress={showPhrase} />
        </ScrollView>
      </View>
    </View>
  );
}

// ScrollView, expo-image and the bubble tail (a border triangle) need `style` (not className)
const styles = StyleSheet.create({
  back: { width: 24, height: 24 },
  headerIcon: { width: 20, height: 20 },
  content: { paddingBottom: 16 },
  fill: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  mascot: { position: "absolute", top: 40, right: 40, bottom: -30, left: 0 },
  preview: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 100,
    height: 150,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: colors.background,
  },
  speaker: { width: 26, height: 26 },
  bubbleTail: {
    alignSelf: "flex-end",
    marginRight: 24,
    borderTopWidth: 14,
    borderTopColor: colors.background,
    borderLeftWidth: 16,
    borderLeftColor: "transparent",
  },
});
