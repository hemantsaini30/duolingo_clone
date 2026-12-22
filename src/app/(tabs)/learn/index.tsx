import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import LessonCard from "@/components/LessonCard";
import { images } from "@/constants/images";
import { getCurrentLesson, getOrderedLessons } from "@/data/lessons";
import { getUnitById } from "@/data/units";
import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { useProgressStore } from "@/store/progressStore";

type Segment = "lessons" | "practice";

const segments: { id: Segment; label: string }[] = [
  { id: "lessons", label: "Lessons" },
  { id: "practice", label: "Practice" },
];

export default function Learn() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [segment, setSegment] = useState<Segment>("lessons");
  const [bookmarked, setBookmarked] = useState(false);

  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguage);
  const { completedLessonIds, activeLessonId, setActiveLesson } = useProgressStore();

  // The root layout only shows this screen when a language is selected
  if (!selectedLanguageId) {
    return null;
  }

  const lessons = getOrderedLessons(selectedLanguageId);
  const currentLesson = getCurrentLesson(selectedLanguageId, completedLessonIds, activeLessonId);
  const unit = currentLesson ? getUnitById(currentLesson.unitId) : undefined;

  if (!currentLesson || !unit) {
    return null;
  }

  const completedCount = lessons.filter((lesson) => completedLessonIds.includes(lesson.id)).length;
  // The picture takes less room on short screens, so the lesson list stays usable
  const heroHeight = Math.min(345, height * 0.4);

  const openLesson = (lessonId: string) => {
    setActiveLesson(lessonId);
    posthog?.capture("lesson_selected", { lesson_id: lessonId, language: selectedLanguageId });
    router.push({ pathname: "/learn/[id]", params: { id: lessonId } });
  };

  return (
    <View className="flex-1 bg-background">
      {/* Café picture with the header on top of its white sky */}
      <View style={{ height: heroHeight }}>
        <Image source={images.lessonsHero} style={styles.hero} contentFit="cover" contentPosition="bottom" />
        {/* A white fade blends the bottom of the picture into the page */}
        <View className="absolute bottom-0 left-0 right-0 h-[40px] bg-linear-to-t from-background to-transparent" />

        <View className="flex-row items-start px-[18px]" style={{ paddingTop: insets.top + 8 }}>
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={12}
            accessibilityLabel="Back to home"
            onPress={() => router.navigate("/")}
            className="mt-[3px]"
          >
            <Image source={images.iconBack} style={styles.back} />
          </TouchableOpacity>
          <View className="ml-[14px] flex-1">
            <Text className="font-poppins-semibold text-[19px] leading-[28px] text-text-primary" numberOfLines={1}>
              {currentLesson.title}
            </Text>
            <Text className="font-poppins text-[14px] leading-[22px] text-text-secondary">
              Unit {unit.order} • {completedCount} / {lessons.length} lessons
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            hitSlop={12}
            accessibilityLabel="Bookmark"
            accessibilityState={{ selected: bookmarked }}
            onPress={() => setBookmarked(!bookmarked)}
          >
            <Image source={bookmarked ? images.iconBookmarkFilled : images.iconBookmark} style={styles.bookmark} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Lessons / Practice switch, overlapping the bottom of the picture */}
      <View className="mx-[13px] -mt-[12px] h-[54px] flex-row rounded-[18px] bg-surface">
        {segments.map(({ id, label }) => {
          const active = segment === id;

          return (
            <TouchableOpacity
              key={id}
              activeOpacity={0.8}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => setSegment(id)}
              className={active ? "segment segment--active" : "segment"}
            >
              <Text className={active ? "segment__label segment__label--active" : "segment__label"}>{label}</Text>
              {active && <View className="segment__underline" />}
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {segment === "lessons" ? (
          lessons.map((lesson, index) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              number={index + 1}
              completed={completedLessonIds.includes(lesson.id)}
              active={lesson.id === currentLesson.id}
              onPress={() => openLesson(lesson.id)}
            />
          ))
        ) : (
          <View className="items-center py-10">
            <Text className="type--h3 text-text-primary">Practice is coming soon</Text>
            <Text className="type--body-md mt-2 text-center text-text-secondary">
              Finish a few lessons and come back to review them.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// expo-image and ScrollView need `style` (not className)
const styles = StyleSheet.create({
  hero: { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 },
  back: { width: 24, height: 24 },
  bookmark: { width: 26, height: 30 },
  content: { paddingHorizontal: 19, paddingTop: 20, paddingBottom: 16, gap: 8 },
});
