import { isClerkAPIResponseError, useSSO, useSignIn, useSignUp } from "@clerk/expo";
import * as AuthSession from "expo-auth-session";
import { router, type Href } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

import { posthog } from "@/lib/posthog";

export type AuthMode = "sign-in" | "sign-up";
export type SocialStrategy = "oauth_google" | "oauth_facebook" | "oauth_apple";

// Pulls a readable message out of a Clerk error
function getErrorMessage(error: unknown) {
  if (isClerkAPIResponseError(error)) {
    return error.errors[0]?.longMessage ?? error.errors[0]?.message ?? error.message;
  }
  if (error instanceof Error) return error.message;
  return "Please try again.";
}

function showError(error: unknown) {
  Alert.alert("Something went wrong", getErrorMessage(error));
}

// Shows the error and returns false, so a step can end with `return fail(error)`
function fail(error: unknown) {
  showError(error);
  posthog?.captureException(error);
  return false;
}

// Clerk auth for the Sign Up and Sign In screens:
// - Sign Up: email + password, then a 6-digit email code
// - Sign In: email, then a 6-digit email code (the screen has no password field)
// - Social: Google, Facebook, Apple through the browser (works in Expo Go)
export function useAuthFlow(mode: AuthMode) {
  const { signIn } = useSignIn();
  const { signUp } = useSignUp();
  const { startSSOFlow } = useSSO();
  const [loading, setLoading] = useState(false);

  // Step 1. Returns true when the code was sent, so the screen can open the verification modal
  const sendCode = async (emailAddress: string, password: string) => {
    const email = emailAddress.trim();

    if (!email || (mode === "sign-up" && !password)) {
      Alert.alert("Missing details", mode === "sign-up" ? "Enter your email and password." : "Enter your email.");
      return false;
    }

    setLoading(true);
    try {
      if (mode === "sign-up") {
        const { error } = await signUp.password({ emailAddress: email, password });
        if (error) return fail(error);

        const { error: sendError } = await signUp.verifications.sendEmailCode();
        if (sendError) return fail(sendError);
      } else {
        const { error } = await signIn.emailCode.sendCode({ emailAddress: email });
        if (error) return fail(error);
      }
      return true;
    } finally {
      setLoading(false);
    }
  };

  // Step 2. Returns true when the user is signed in
  const verifyCode = async (code: string) => {
    setLoading(true);
    try {
      if (mode === "sign-up") {
        const { error } = await signUp.verifications.verifyEmailCode({ code });
        if (error) return fail(error);

        if (signUp.status !== "complete") {
          Alert.alert("Almost there", "Your account needs more information before you can continue.");
          return false;
        }
        const { error: finalizeError } = await signUp.finalize({ navigate: goHome });
        if (finalizeError) return fail(finalizeError);
        posthog?.capture("user_signed_up", { auth_method: "email_code" });
      } else {
        const { error } = await signIn.emailCode.verifyCode({ code });
        if (error) return fail(error);

        if (signIn.status !== "complete") {
          Alert.alert("More steps needed", "This account needs an extra verification step that is not supported yet.");
          return false;
        }
        const { error: finalizeError } = await signIn.finalize({ navigate: goHome });
        if (finalizeError) return fail(finalizeError);
        posthog?.capture("user_signed_in", { auth_method: "email_code" });
      }
      return true;
    } finally {
      setLoading(false);
    }
  };

  const signInWithSocial = async (strategy: SocialStrategy) => {
    setLoading(true);
    try {
      // Clerk only finishes social sign in if this exact URL is in Dashboard > Native applications > Allowlist for mobile SSO redirect
      const redirectUrl = AuthSession.makeRedirectUri({ path: "sso-callback" });
      if (__DEV__) console.log("Clerk SSO redirect URL:", redirectUrl);

      const { createdSessionId, setActive, signUp: ssoSignUp, authSessionResult } = await startSSOFlow({ strategy });
      if (__DEV__) console.log("Clerk SSO browser result:", authSessionResult?.type, "session:", !!createdSessionId);

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        posthog?.capture("user_signed_in", { auth_method: strategy });
        router.replace("/(tabs)/index");
      } else if (ssoSignUp?.missingFields?.length) {
        // The provider signed the user in, but Clerk still wants more info (for example a required password)
        Alert.alert(
          "Sign up not finished",
          `Clerk still needs: ${ssoSignUp.missingFields.join(", ")}. Make these optional in the Clerk Dashboard to allow social sign up.`,
        );
      } else if (authSessionResult?.type === "success") {
        // The browser came back, but Clerk did not finish the sign in. This is what happens when the redirect URL is not allowlisted.
        Alert.alert(
          "Google sign in did not finish",
          `Add this URL in Clerk Dashboard > Native applications > Allowlist for mobile SSO redirect, then try again:\n\n${redirectUrl}`,
        );
      }
      // Otherwise the user closed the browser, so there is nothing to show
    } catch (error) {
      console.warn("Social sign in failed", error);
      posthog?.captureException(error, { auth_method: strategy });
      showError(error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, sendCode, verifyCode, signInWithSocial };
}

// Called by Clerk right before the new session becomes active
function goHome({ decorateUrl }: { decorateUrl: (url: string) => string }) {
  router.replace(decorateUrl("/") as Href);
}
