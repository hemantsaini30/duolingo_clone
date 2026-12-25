import { Image } from "expo-image";
import { router } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { getLanguageById, languages } from "@/data/languages";
import { posthog } from "@/lib/posthog";
import { useLanguageStore } from "@/store/languageStore";
import { colors, fontFamily } from "@/theme";
import type { LanguageId } from "@/types/learning";

export default function LanguageSelection() {
  const savedLanguage = useLanguageStore((state) => state.selectedLanguage);
  const setSelectedLanguage = useLanguageStore((state) => state.setSelectedLanguage);

  // The highlighted card is local until the user presses Confirm, then it is saved in the store
  const [selectedId, setSelectedId] = useState<LanguageId>(savedLanguage ?? languages[0].id);
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const visibleLanguages = languages.filter(
    (language) =>
      language.name.toLowerCase().includes(query) ||
      language.nativeName.toLowerCase().includes(query),
  );

  // After a reload there may be no screen to go back to, so fall back to home.
  // Home is only available once a language is saved, so first time users stay on this screen.
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else if (savedLanguage) {
      router.replace("/");
    }
  };

  const confirmLanguage = () => {
    setSelectedLanguage(selectedId);
    const language = getLanguageById(selectedId);
    if (language) {
      posthog?.capture("language_selected", {
        language_code: language.speechCode,
        language_name: language.name,
      });
    }

    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="flex-1">
        <View className="flex-1 px-[26px]">
          {/* Header: back button + centered title */}
          <View className="h-12 items-center justify-center">
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={goBack}
              hitSlop={16}
              className="absolute left-0 h-10 w-10 justify-center"
            >
              <View className="ml-1 h-[14px] w-[14px] rotate-45 border-b-2 border-l-2 border-text-primary" />
            </TouchableOpacity>
            <Text className="font-poppins-medium text-[20px] leading-[28px] text-text-primary">
              Choose a language
            </Text>
          </View>

          {/* Search */}
          <View className="search-bar mt-4">
            <View>
              <View className="h-[17px] w-[17px] rounded-full border-2 border-text-secondary" />
              <View className="absolute -bottom-[3px] -right-[3px] h-[7px] w-[2px] rotate-[-45deg] rounded-full bg-text-secondary" />
            </View>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search languages"
              placeholderTextColor={colors.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              underlineColorAndroid="transparent"
              style={styles.input}
            />
          </View>

          {/* Language list */}
          <Text className="mt-6 font-poppins-medium text-[17px] leading-[24px] text-text-primary">
            Popular
          </Text>
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {visibleLanguages.map((language) => {
              const selected = language.id === selectedId;

              return (
                <TouchableOpacity
                  key={language.id}
                  activeOpacity={0.8}
                  onPress={() => setSelectedId(language.id)}
                  className={
                    selected
                      ? "language-card language-card--selected"
                      : "language-card"
                  }
                >
                  <View className="language-card__flag">
                    <Text style={styles.flag}>{language.flag}</Text>
                  </View>

                  <View className="ml-4 flex-1">
                    <Text className="language-card__name">{language.name}</Text>
                    <Text className="language-card__native-name">
                      {language.nativeName}
                    </Text>
                  </View>

                  {selected ? (
                    <View className="h-[26px] w-[26px] items-center justify-center rounded-full bg-lingua-deep-purple">
                      <View className="-mt-[2px] h-[11px] w-[6px] rotate-45 border-b-2 border-r-2 border-background" />
                    </View>
                  ) : (
                    <View className="mr-1 h-[10px] w-[10px] rotate-[-45deg] border-b-2 border-r-2 border-text-secondary" />
                  )}
                </TouchableOpacity>
              );
            })}

            {visibleLanguages.length === 0 && (
              <Text className="py-8 text-center font-poppins text-[14px] text-text-secondary">
                No languages found. Try another search.
              </Text>
            )}
          </ScrollView>

          {/* Confirm */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={confirmLanguage}
            className="button--primary my-4"
          >
            <Text className="button__label">Confirm</Text>
          </TouchableOpacity>
        </View>

        {/* Earth illustration below the button, pinned to the bottom of the page */}
        <View className="overflow-hidden" style={styles.earthBox}>
          <Image
            source={images.earth}
            style={styles.earth}
            contentFit="contain"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

// ScrollView, TextInput and expo-image need `style` (not className)
const styles = StyleSheet.create({
  // Only the language list scrolls. The small vertical padding keeps the card shadows from being clipped.
  list: { flex: 1, marginTop: 12 },
  listContent: { gap: 8, paddingVertical: 4 },
  input: {
    flex: 1,
    padding: 0,
    marginLeft: 12,
    fontFamily: fontFamily.regular,
    fontSize: 15,
    color: colors.textPrimary,
  },
  flag: { fontSize: 26 },
  // The earth PNG is square with transparent padding. It is widened a bit, then shifted up and cropped
  // by the box so only the landmarks and the top of the globe show, like the design.
  earthBox: { aspectRatio: 1.75 },
  earth: {
    width: "108%",
    aspectRatio: 1,
    marginLeft: "-4%",
    marginTop: "-17.5%",
  },
});
