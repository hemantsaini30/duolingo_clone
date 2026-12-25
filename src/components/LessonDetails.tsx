import { Text, View } from "react-native";

import type { Language, Lesson } from "@/types/learning";

type LessonDetailsProps = {
  language: Language;
  lesson: Lesson;
};

// What this lesson is about: language, title and goal
export default function LessonDetails({ language, lesson }: LessonDetailsProps) {
  return (
    <View className="px-[14px] pt-4">
      <View className="lesson-detail">
        <Text className="font-poppins-medium text-[13px] leading-[20px] text-lingua-deep-purple">
          {language.flag} {language.name}
        </Text>
        <Text className="lesson-detail__heading">{lesson.title}</Text>
        <Text className="lesson-detail__text">{lesson.goal}</Text>
      </View>
    </View>
  );
}
