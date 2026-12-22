import { useAuth } from "@clerk/expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { colors } from "@/theme";

// The real profile screen comes later. For now it holds the sign out and testing actions.
export default function Profile() {
  const { signOut } = useAuth();

  // Capture before signing out, because the PostHog identity is reset once the session ends
  const handleSignOut = () => {
    posthog?.capture("user_signed_out");
    signOut();
  };

  // Testing helper: wipes AsyncStorage and the in-memory language, so the language selection screen shows again
  const clearStorage = async () => {
    await AsyncStorage.clear();
    useLanguageStore.setState({ selectedLanguage: null });
  };

  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="flex-1 justify-center px-6">
        <Text className="type--h2 mb-6 text-center text-text-primary">Profile</Text>
        <TouchableOpacity activeOpacity={0.85} onPress={handleSignOut} className="button--secondary">
          <Text className="button__label--secondary">Sign out</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.85} onPress={clearStorage} className="button--secondary mt-3">
          <Text className="button__label--secondary">Clear storage (testing)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
