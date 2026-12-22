import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SpeechBubble } from "@/components/SpeechBubble";
import { images } from "@/constants/images";
import { colors } from "@/theme";

// Poppins Black is the heaviest weight available, so a thin same-color shadow thickens the strokes a bit more
const headlineShadow = { textShadowOffset: { width: 0.7, height: 0 }, textShadowRadius: 0.5 };

export default function Onboarding() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="flex-1 px-6 pb-6 pt-2">
        {/* Logo + app name */}
        <View className="flex-row items-center justify-center">
          {/* The logo image has transparent padding, so negative margins center the visible fox + text */}
          <Image source={images.mascotLogo} style={styles.logo} contentFit="contain" />
          <Text className="font-poppins-bold text-[24px] text-text-primary">muolingo</Text>
        </View>

        {/* Headline */}
        <View className="mt-6">
          <Text className="font-poppins-black text-[34px] leading-[46px] text-text-primary" style={styles.headline}>
            Your AI language
          </Text>
          <Text className="font-poppins-black text-[34px] leading-[46px] text-text-primary" style={styles.headline}>
            <Text className="text-lingua-deep-purple" style={styles.headlineAccent}>
              teacher
            </Text>
            .
          </Text>
          <Text className="mt-3 font-poppins text-[15px] leading-7 text-text-secondary">
            Real conversations, personalized lessons, anytime, anywhere.
          </Text>
        </View>

        {/* Mascot illustration */}
        <View className="mt-4 flex-1">
          <View className="absolute bottom-[3%] h-6 w-[60%] self-center rounded-full bg-text-primary/10" />
          <Image source={images.mascotWelcome} style={styles.mascot} contentFit="contain" />

          <SpeechBubble
            text="Hello!"
            className="left-0 top-[6%] -rotate-6 bg-bubble-blue"
            tailClassName="bg-bubble-blue"
            textClassName="text-text-primary"
            tailSide="right"
          />
          <SpeechBubble
            text="¡Hola!"
            className="right-[6%] top-0 -rotate-6 bg-bubble-purple"
            tailClassName="bg-bubble-purple"
            textClassName="text-lingua-deep-purple"
            tailSide="left"
          />
          <SpeechBubble
            text="你好!"
            className="right-0 top-[28%] rotate-6 bg-bubble-red"
            tailClassName="bg-bubble-red"
            textClassName="text-error"
            tailSide="left"
          />
        </View>

        {/* Call to action */}
        <Link href="/sign-up" asChild>
          <TouchableOpacity activeOpacity={0.85} className="button--primary mt-4 px-6">
            <Text className="button__label">Get Started</Text>
            <View className="absolute right-6 h-3 w-3 rotate-[-45deg] border-b-2 border-r-2 border-background" />
          </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  );
}

// expo-image needs `style` (not className). The mascot PNG has transparent padding, so it is scaled up.
const styles = StyleSheet.create({
  headline: { ...headlineShadow, textShadowColor: colors.textPrimary },
  headlineAccent: { textShadowColor: colors.linguaDeepPurple },
  logo: { width: 64, height: 64, marginLeft: -14, marginRight: -4 },
  mascot: {
    position: "absolute",
    top: "8%",
    left: 0,
    right: 0,
    height: "100%",
    transform: [{ scale: 1.25 }],
  },
});
