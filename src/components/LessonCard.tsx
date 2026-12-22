import { Image } from "expo-image";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { images } from "@/constants/images";
import type { Lesson } from "@/types/learning";

type LessonCardProps = {
  lesson: Lesson;
  number: number; // Position in the list, starting at 1
  completed: boolean;
  active: boolean; // The lesson the learner has selected
  onPress: () => void;
};

// Every card can be opened. The lock only shows that a lesson has not been started yet.
export default function LessonCard({ lesson, number, completed, active, onPress }: LessonCardProps) {
  const notStarted = !completed && !active;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      className={active ? "lesson-card lesson-card--active" : "lesson-card"}
    >
      <View className="flex-1 pr-3">
        <Text className={active ? "lesson-card__number text-lingua-deep-purple" : "lesson-card__number"}>Lesson {number}</Text>
        <Text className="lesson-card__title">{lesson.title}</Text>
        {active && (
          <Text className="lesson-card__meta text-lingua-deep-purple">{completed ? "Completed" : "In progress"}</Text>
        )}
        {notStarted && <Text className="lesson-card__meta">0 / {lesson.activities.length} activities</Text>}
      </View>

      {active ? (
        <Image source={lesson.image} style={styles.thumbnail} contentFit="cover" />
      ) : completed ? (
        <View accessibilityLabel="Completed" className="h-[22px] w-[22px] items-center justify-center rounded-full bg-[#58B82F]">
          <Image source={images.iconCheck} style={styles.check} />
        </View>
      ) : (
        <Image source={images.iconLock} style={styles.lock} />
      )}
    </TouchableOpacity>
  );
}

// expo-image needs `style` (not className)
const styles = StyleSheet.create({
  thumbnail: { width: 48, height: 48, borderRadius: 12 },
  check: { width: 16, height: 16 },
  lock: { width: 24, height: 24 },
});
