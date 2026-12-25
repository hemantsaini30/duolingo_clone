import "../global.css";

import { ClerkProvider, useAuth, useUser } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { useFonts } from "expo-font";
import { Stack, usePathname } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { PostHogProvider } from "posthog-react-native";
import { useEffect, useRef } from "react";

import { posthog } from "@/lib/posthog";
import { disconnectStreamClient } from "@/lib/stream";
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
  const { user } = useUser();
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

  // Link PostHog events to the Clerk user. This runs after a fresh sign in, when a saved session is
  // restored on launch and when the language changes. PostHog only sends properties that changed.
  // The email and name are never sent.
  const isIdentified = useRef(false);
  const signupDate = user?.createdAt?.toISOString();
  useEffect(() => {
    if (!isReady) return;

    if (userId) {
      posthog?.identify(userId, {
        // A missing language never overwrites one saved earlier, for example on a new device
        $set: selectedLanguage ? { preferred_language: selectedLanguage } : {},
        $set_once: {
          // The day the Clerk account was created, so existing users do not get today's date
          ...(signupDate && { signup_date: signupDate }),
          ...(!selectedLanguage && { preferred_language: null }),
        },
      });
      isIdentified.current = true;
    } else if (isIdentified.current) {
      // The user signed out (or the session ended), so stop linking new events to them
      posthog?.reset();
      isIdentified.current = false;
    }
  }, [isReady, userId, signupDate, selectedLanguage]);

  // Close the Stream connection when the user signs out
  useEffect(() => {
    if (isLoaded && !userId) {
      disconnectStreamClient();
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
