import "../global.css";

import { ClerkProvider, useAuth } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { useFonts } from "expo-font";
import { Stack, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { PostHogProvider } from "posthog-react-native";
import { useEffect, useRef } from "react";

import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { fontFiles } from "@/theme";

// Keep the splash screen visible until the fonts and the saved session are ready
SplashScreen.preventAutoHideAsync();

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Add EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY to the .env file");
}

// Signed in users only see the app routes. Everyone else sees onboarding and the auth screens.
// Signed in users without a selected language can only see the language screen, so they pick one first.
// Expo Router moves the user automatically when the sign in state or the selected language changes.
function RootStack() {
  const { isLoaded, isSignedIn, userId } = useAuth();
  const selectedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const hasHydrated = useLanguageStore((state) => state.hasHydrated);

  // Clerk restores the saved session and Zustand restores the saved language,
  // so the splash screen stays visible until both are ready
  const isReady = isLoaded && hasHydrated;

  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);

  // Link PostHog events to the Clerk user. This runs after a fresh sign in and when a saved session
  // is restored on launch. Only the Clerk user id is sent, never the email or name.
  const identifiedUserId = useRef<string | null>(null);
  useEffect(() => {
    if (!isLoaded) return;

    if (userId) {
      if (identifiedUserId.current !== userId) {
        posthog?.identify(userId);
        identifiedUserId.current = userId;
      }
    } else if (identifiedUserId.current) {
      // The user signed out (or the session ended), so stop linking new events to them
      posthog?.reset();
      identifiedUserId.current = null;
    }
  }, [isLoaded, userId]);

  if (!isReady) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!isSignedIn && !!selectedLanguage}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="language" />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontFiles);
  const pathname = usePathname();
  const previousPathname = useRef<string | undefined>(undefined);

  // Manual screen tracking for Expo Router, without sending raw route params that could contain PII
  useEffect(() => {
    if (previousPathname.current !== pathname) {
      posthog?.screen(pathname, {
        previous_screen: previousPathname.current ?? null,
      });
      previousPathname.current = pathname;
    }
  }, [pathname]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const appTree = (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <RootStack />
    </ClerkProvider>
  );

  // PostHog is skipped when POSTHOG_PROJECT_TOKEN is not configured
  return posthog ? (
    <PostHogProvider client={posthog} autocapture={{ captureScreens: false }}>
      {appTree}
    </PostHogProvider>
  ) : (
    appTree
  );
}
