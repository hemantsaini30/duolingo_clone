import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { LanguageId } from "@/types/learning";

type LanguageState = {
  selectedLanguage: LanguageId | null; // null until the user picks a language
  hasHydrated: boolean; // true once the saved value has been read from AsyncStorage
  setSelectedLanguage: (id: LanguageId) => void;
};

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      selectedLanguage: null,
      hasHydrated: false,
      setSelectedLanguage: (id) => set({ selectedLanguage: id }),
    }),
    {
      name: "language-storage",
      storage: createJSONStorage(() => AsyncStorage),
      // Only the selected language is saved. The other values are rebuilt on every app start.
      partialize: (state) => ({ selectedLanguage: state.selectedLanguage }),
      onRehydrateStorage: () => () => {
        useLanguageStore.setState({ hasHydrated: true });
      },
    },
  ),
);
