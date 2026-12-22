import { Text, View } from "react-native";

type SpeechBubbleProps = {
  text: string;
  // Position, rotation and background color, e.g. "left-0 top-[6%] -rotate-6 bg-bubble-blue"
  className: string;
  // Tail color must match the bubble background, e.g. "bg-bubble-blue"
  tailClassName: string;
  textClassName: string;
  tailSide: "left" | "right";
};

export function SpeechBubble({ text, className, tailClassName, textClassName, tailSide }: SpeechBubbleProps) {
  return (
    <View className={`absolute rounded-3xl px-5 py-4 ${className}`}>
      <View
        className={`absolute -bottom-1 h-4 w-4 rotate-45 ${tailClassName} ${tailSide === "left" ? "left-5" : "right-5"}`}
      />
      <Text className={`font-poppins-medium text-[20px] ${textClassName}`}>{text}</Text>
    </View>
  );
}
