import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/theme";

type PlaceholderScreenProps = {
  title: string;
};

// Temporary content for the tab screens that are not built yet
export default function PlaceholderScreen({ title }: PlaceholderScreenProps) {
  return (
    <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: colors.background }}>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="type--h2 text-text-primary">{title}</Text>
        <Text className="type--body-md mt-2 text-text-secondary">Coming soon</Text>
      </View>
    </SafeAreaView>
  );
}
