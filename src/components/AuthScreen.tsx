import { Image } from "expo-image";
import { Link, router, type Href } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { VerificationModal } from "@/components/VerificationModal";
import { images } from "@/constants/images";
import { useAuthFlow, type AuthMode, type SocialStrategy } from "@/hooks/useAuthFlow";
import { colors, fontFamily } from "@/theme";

type AuthScreenProps = {
  title: string;
  subtitle: string;
  submitLabel: string;
  mode: AuthMode;
  footerText: string;
  footerLinkLabel: string;
  footerHref: Href;
};

const socialButtons: { label: string; icon: number; strategy: SocialStrategy }[] = [
  { label: "Continue with Google", icon: images.iconGoogle, strategy: "oauth_google" },
  { label: "Continue with Facebook", icon: images.iconFacebook, strategy: "oauth_facebook" },
  { label: "Continue with Apple", icon: images.iconApple, strategy: "oauth_apple" },
];

// Shared layout for the Sign Up and Sign In screens
export function AuthScreen({
  title,
  subtitle,
  submitLabel,
  mode,
  footerText,
  footerLinkLabel,
  footerHref,
}: AuthScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [verificationVisible, setVerificationVisible] = useState(false);

  const { loading, sendCode, verifyCode, signInWithSocial } = useAuthFlow(mode);
  const showPassword = mode === "sign-up";

  // After a reload there may be no screen to go back to, so fall back to onboarding
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/onboarding");
    }
  };

  // Open the code modal once Clerk has emailed the code
  const handleSubmit = async () => {
    if (await sendCode(email, password)) {
      setVerificationVisible(true);
    }
  };

  // On success the root layout switches to the home route, so the modal only needs closing
  const handleCodeComplete = async (code: string) => {
    if (await verifyCode(code)) {
      setVerificationVisible(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="px-[30px] pt-2">
          {/* Back button */}
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={handleBack}
            hitSlop={16}
            className="h-10 w-10 justify-center"
          >
            <View className="ml-1 h-[14px] w-[14px] rotate-45 border-b-2 border-l-2 border-text-primary" />
          </TouchableOpacity>

          {/* Heading */}
          <Text className="mt-7 font-poppins-bold text-[27px] leading-[36px] text-text-primary">{title}</Text>
          <Text className="mt-1 font-poppins text-[14px] leading-[22px] text-text-secondary">{subtitle}</Text>

          {/* Mascot peeking over the first field, with sparkles around it */}
          <View className="mt-3 h-[138px] items-center overflow-hidden">
            <Image source={images.mascotAuth} style={styles.mascot} contentFit="contain" />
            <Text className="absolute left-1/2 top-[26px] -ml-[96px] text-[20px] text-[#F5A524]">✦</Text>
            <Text className="absolute left-1/2 top-[30px] ml-[86px] text-[20px] text-lingua-blue">✦</Text>
            <Text className="absolute left-1/2 top-[62px] ml-[78px] text-[22px] text-[#FFD34D]">✦</Text>
          </View>

          {/* Email */}
          <View className="field">
            <Text className="field__label">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="alex@gmail.com"
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              underlineColorAndroid="transparent"
              style={styles.input}
            />
          </View>

          {/* Password (Sign Up only) */}
          {showPassword && (
            <View className="field mt-[14px]">
              <Text className="field__label">Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                placeholderTextColor={colors.textSecondary}
                secureTextEntry={!passwordVisible}
                autoCapitalize="none"
                autoCorrect={false}
                underlineColorAndroid="transparent"
                style={styles.input}
              />
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => setPasswordVisible((visible) => !visible)}
                hitSlop={12}
                className="absolute right-[18px] top-[26px]"
              >
                <Image
                  source={passwordVisible ? images.iconEyeOff : images.iconEye}
                  style={styles.eye}
                  tintColor={colors.textSecondary}
                />
              </TouchableOpacity>
            </View>
          )}

          {/* Main button */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSubmit}
            disabled={loading}
            className="button--auth mt-[22px]"
          >
            <Text className="button__label">{submitLabel}</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View className="mt-6 flex-row items-center">
            <View className="h-px flex-1 bg-border" />
            <Text className="mx-4 font-poppins text-[14px] text-text-secondary">or continue with</Text>
            <View className="h-px flex-1 bg-border" />
          </View>

          {/* Social auth */}
          <View className="mt-5 gap-2">
            {socialButtons.map((button) => (
              <TouchableOpacity
                key={button.label}
                activeOpacity={0.7}
                onPress={() => signInWithSocial(button.strategy)}
                disabled={loading}
                className="button--social"
              >
                <Image source={button.icon} style={styles.socialIcon} contentFit="contain" />
                <Text className="button__label--social">{button.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Required by Clerk for sign-ups on web. It is not shown on iOS and Android. */}
          <View nativeID="clerk-captcha" />
        </View>

        {/* Footer pinned to the bottom of the screen */}
        <View className="mt-auto flex-row justify-center px-[30px] pb-4 pt-8">
          <Text className="font-poppins text-[14px] text-text-secondary">{footerText} </Text>
          <Link href={footerHref} replace>
            <Text className="font-poppins-medium text-[14px] text-lingua-deep-purple">{footerLinkLabel}</Text>
          </Link>
        </View>
      </ScrollView>

      <VerificationModal
        visible={verificationVisible}
        email={email}
        onClose={() => setVerificationVisible(false)}
        onComplete={handleCodeComplete}
      />
    </SafeAreaView>
  );
}

// expo-image and TextInput need `style` (not className)
const styles = StyleSheet.create({
  content: { flexGrow: 1 },
  // The mascot PNG has transparent padding, so it is scaled up, mirrored (to wave with the left hand like the design)
  // and shifted up so the ears touch the top of the box
  mascot: {
    position: "absolute",
    top: -42,
    width: 232,
    height: 232,
    transform: [{ scaleX: -1 }],
  },
  input: {
    padding: 0,
    marginTop: 2,
    fontFamily: fontFamily.regular,
    fontSize: 16,
    color: colors.textPrimary,
  },
  eye: { width: 24, height: 24 },
  socialIcon: { width: 24, height: 24 },
});
