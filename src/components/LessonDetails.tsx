import { Text, TouchableOpacity, View } from "react-native";

import type { Language, Lesson, Phrase } from "@/types/learning";

type LessonDetailsProps = {
  language: Language;
  lesson: Lesson;
  onPhrasePress: (phrase: Phrase) => void;
};

// What this lesson is about: language, title, goal, phrases and the AI teacher's context
export default function LessonDetails({ language, lesson, onPhrasePress }: LessonDetailsProps) {
  return (
    <View className="gap-3 px-[14px] pt-4">
      <View className="lesson-detail">
        <Text className="font-poppins-medium text-[13px] leading-[20px] text-lingua-deep-purple">
          {language.flag} {language.name}
        </Text>
        <Text className="lesson-detail__heading">{lesson.title}</Text>
        <Text className="lesson-detail__text">{lesson.goal}</Text>
      </View>

      <View className="lesson-detail">
        <Text className="lesson-detail__heading">Phrases</Text>
        {lesson.phrases.map((phrase) => (
          <TouchableOpacity key={phrase.text} activeOpacity={0.7} onPress={() => onPhrasePress(phrase)} className="mt-3">
            <Text className="font-poppins-medium text-[15px] leading-[22px] text-text-primary">{phrase.text}</Text>
            {phrase.pronunciation && <Text className="lesson-detail__text">{phrase.pronunciation}</Text>}
            <Text className="lesson-detail__text">{phrase.translation}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View className="lesson-detail">
        <Text className="lesson-detail__heading">AI teacher context</Text>
        <Text className="lesson-detail__text">{lesson.teacherPrompt.instructions}</Text>
      </View>
    </View>
  );
}
