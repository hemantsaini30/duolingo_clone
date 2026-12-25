import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { images } from "@/constants/images";
import { colors } from "@/theme";

export type TalkButtonMode = "start" | "waiting" | "ready" | "opening" | "listening";

type TalkButtonProps = {
  mode: TalkButtonMode;
  onStart: () => void;
  onPressIn: () => void;
  onPressOut: () => void;
};

const labels: Record<TalkButtonMode, string> = {
  start: "Start Call",
  waiting: "Please wait…",
  ready: "Hold to talk",
  opening: "Opening mic…",
  listening: "Listening… release to send",
};

const circleClasses: Record<TalkButtonMode, string> = {
  start: "talk-button__circle talk-button__circle--start",
  waiting: "talk-button__circle talk-button__circle--waiting",
  ready: "talk-button__circle",
  opening: "talk-button__circle talk-button__circle--active",
  listening: "talk-button__circle talk-button__circle--active",
};

// The one big lesson control: starts the call, then works as a push-to-talk microphone
export default function TalkButton({ mode, onStart, onPressIn, onPressOut }: TalkButtonProps) {
  if (mode === "start") {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onStart}
        accessibilityRole="button"
        accessibilityLabel={labels.start}
        className="talk-button"
      >
        <View className={circleClasses.start}>
          <Image source={images.iconPhoneEnd} style={styles.startIcon} />
        </View>
        <Text className="talk-button__label">{labels.start}</Text>
      </TouchableOpacity>
    );
  }

  const active = mode === "opening" || mode === "listening";

  return (
    <Pressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      disabled={mode === "waiting"}
      // A finger that drifts while holding should not end the turn
      pressRetentionOffset={80}
      accessibilityRole="button"
      accessibilityLabel={labels[mode]}
      accessibilityState={{ disabled: mode === "waiting", busy: active }}
      className="talk-button"
    >
      <View className={circleClasses[mode]}>
        <Image source={images.iconMic} tintColor={active ? colors.background : colors.textPrimary} style={styles.icon} />
      </View>
      <Text className="talk-button__label">{labels[mode]}</Text>
    </Pressable>
  );
}

// expo-image needs `style` (not className)
const styles = StyleSheet.create({
  icon: { width: 40, height: 40 },
  // The hang up handset, turned to look like "pick up"
  startIcon: { width: 48, height: 48, transform: [{ rotate: "135deg" }] },
});
