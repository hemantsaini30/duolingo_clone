import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

import { images } from "@/constants/images";
import { colors } from "@/theme";

type LiveCaptionsProps = {
  teacherText: string;
  // Empty hides the learner's bubble
  learnerText: string;
};

// A long turn would cover the teacher, so only its latest words are shown
function latestWords(text: string, maxLength = 110) {
  if (text.length <= maxLength) return text;

  const tail = text.slice(-maxLength);
  return `…${tail.slice(tail.indexOf(" ") + 1)}`;
}

// The speech bubbles of the lesson: what the teacher says, with the learner's answer below
export default function LiveCaptions({ teacherText, learnerText }: LiveCaptionsProps) {
  return (
    <View>
      <View className="-mt-[26px] ml-[62px] mr-[62px]">
        <View className="caption-bubble caption-bubble--teacher flex-row items-center">
          <View className="flex-1 pr-2">
            <Text className="caption-bubble__text caption-bubble__text--teacher">{latestWords(teacherText)}</Text>
          </View>
          <Image source={images.iconSpeaker} style={styles.speaker} />
        </View>
        <View style={styles.bubbleTail} />
      </View>

      {/* Grey fade behind the controls. At least one line tall, so nothing jumps when the learner starts */}
      <View className="min-h-[44px] justify-end bg-linear-to-b from-transparent to-[#A5A1A6]/80 px-4 pt-2">
        {learnerText !== "" && (
          <View className="caption-bubble caption-bubble--learner">
            <Text className="caption-bubble__text caption-bubble__text--learner">{latestWords(learnerText)}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

// expo-image and the bubble tail (a border triangle) need `style` (not className)
const styles = StyleSheet.create({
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
