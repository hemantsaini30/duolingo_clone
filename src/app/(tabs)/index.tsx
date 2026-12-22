import { useAuth } from "@clerk/expo";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { getLanguageById } from "@/data/languages";
import { useLanguageStore } from "@/store/languageStore";
import { colors } from "@/theme";

export default function Index() {
  const { signOut } = useAuth();
  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguage);
  const selectedLanguage = selectedLanguageId ? getLanguageById(selectedLanguageId) : undefined;

  // Testing helper: wipes AsyncStorage and the in-memory language, so the language selection screen shows again
  const clearStorage = async () => {
    await AsyncStorage.clear();
    useLanguageStore.setState({ selectedLanguage: null });
  };

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <View className="flex-1 px-6 pb-6 pt-2">
        {/* Logo + app name */}
        <View className="flex-row items-center justify-center">
          {/* The logo image has transparent padding, so negative margins center the visible fox + text */}
          <Image source={images.mascotLogo} style={styles.logo} contentFit="contain" />
          <Text className="font-poppins-bold text-[24px] text-text-primary">muolingo</Text>
        </View>

        {/* Selected language, centered in the free space */}
        <View className="flex-1 items-center justify-center">
          {selectedLanguage && (
            <>
              <Text className="type--body-md mb-4 text-text-secondary">You are learning</Text>
              <View className="w-full items-center rounded-[24px] border border-lingua-purple bg-bubble-purple px-6 py-8 shadow-sm">
                <View className="h-[88px] w-[88px] items-center justify-center rounded-full border border-border bg-background">
                  <Text style={styles.flag}>{selectedLanguage.flag}</Text>
                </View>
                <Text className="type--h2 mt-4 text-text-primary">{selectedLanguage.name}</Text>
                <Text className="type--body-lg text-lingua-deep-purple">{selectedLanguage.nativeName}</Text>
                <Text className="type--body-md mt-3 text-center text-text-secondary">
                  {selectedLanguage.description}
                </Text>
              </View>
            </>
          )}
        </View>

        {/* Actions */}
        <Link href="/language" asChild>
          <TouchableOpacity activeOpacity={0.85} className="button--primary">
            <Text className="button__label">Change language</Text>
          </TouchableOpacity>
        </Link>
        <TouchableOpacity activeOpacity={0.85} onPress={() => signOut()} className="button--secondary mt-3">
          <Text className="button__label--secondary">Sign out</Text>
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.85} onPress={clearStorage} className="button--secondary mt-3">
          <Text className="button__label--secondary">Clear storage (testing)</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// expo-image needs `style` (not className)
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  logo: { width: 64, height: 64, marginLeft: -14, marginRight: -4 },
  flag: { fontSize: 44 },
});
