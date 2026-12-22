import { Image } from "expo-image";
import { useAuth } from "@clerk/expo";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { images } from "@/constants/images";
import { colors, typeScale, type TypeStyleName } from "@/theme";

// Class names are written out in full so NativeWind can find them
const primaryColors = [
  { name: "Lingua Purple", hex: colors.linguaPurple, className: "bg-lingua-purple" },
  { name: "Lingua Deep Purple", hex: colors.linguaDeepPurple, className: "bg-lingua-deep-purple" },
  { name: "Lingua Blue", hex: colors.linguaBlue, className: "bg-lingua-blue" },
  { name: "Lingua Green", hex: colors.linguaGreen, className: "bg-lingua-green" },
];

const semanticColors = [
  { name: "Success", hex: colors.success, className: "bg-success" },
  { name: "Warning", hex: colors.warning, className: "bg-warning" },
  { name: "Streak", hex: colors.streak, className: "bg-streak" },
  { name: "Error", hex: colors.error, className: "bg-error" },
  { name: "Info", hex: colors.info, className: "bg-info" },
];

const neutralColors = [
  { name: "Text / Primary", hex: colors.textPrimary, className: "bg-text-primary" },
  { name: "Text / Secondary", hex: colors.textSecondary, className: "bg-text-secondary" },
  { name: "Border", hex: colors.border, className: "bg-border" },
  { name: "Surface", hex: colors.surface, className: "bg-surface" },
  { name: "Background", hex: colors.background, className: "bg-background border border-border" },
];

const typeClassNames: Record<TypeStyleName, string> = {
  h1: "type--h1",
  h2: "type--h2",
  h3: "type--h3",
  h4: "type--h4",
  bodyLg: "type--body-lg",
  bodyMd: "type--body-md",
  bodySm: "type--body-sm",
  caption: "type--caption",
};

const weightLabels = { regular: "Regular", medium: "Medium", semibold: "SemiBold", bold: "Bold", extrabold: "ExtraBold", black: "Black" };

type Swatch = { name: string; hex: string; className: string };

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mb-5 rounded-3xl bg-background p-5 shadow-lg">
      <Text className="type--h4 uppercase text-lingua-deep-purple">{title}</Text>
      <View className="mb-4 mt-2 h-px bg-border" />
      {children}
    </View>
  );
}

function SwatchGroup({ title, swatches }: { title: string; swatches: Swatch[] }) {
  return (
    <View className="mb-4">
      <Text className="type--caption mb-3 uppercase text-text-secondary">{title}</Text>
      <View className="flex-row flex-wrap gap-x-4 gap-y-4">
        {swatches.map((swatch) => (
          <View key={swatch.name} className="w-[30%]">
            <View className={`mb-2 h-14 rounded-xl ${swatch.className}`} />
            <Text className="type--caption uppercase text-text-secondary">{swatch.name}</Text>
            <Text className="type--caption text-text-secondary">{swatch.hex.toUpperCase()}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function Index() {
  const { signOut } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Link href="/language" asChild>
          <TouchableOpacity activeOpacity={0.85} className="button--primary mb-3">
            <Text className="button__label">Choose a language</Text>
          </TouchableOpacity>
        </Link>
        <TouchableOpacity activeOpacity={0.85} onPress={() => signOut()} className="button--primary mb-5">
          <Text className="button__label">Sign out</Text>
        </TouchableOpacity>

        <Card title="Brand">
          <View className="flex-row items-center justify-center">
            <Image source={images.mascotLogo} style={styles.logo} contentFit="contain" />
            <Text className="font-poppins-bold text-[56px] leading-[64px] text-text-primary">lingua</Text>
          </View>
        </Card>

        <Card title="Colors">
          <SwatchGroup title="Primary" swatches={primaryColors} />
          <SwatchGroup title="Semantic" swatches={semanticColors} />
          <SwatchGroup title="Neutrals" swatches={neutralColors} />
        </Card>

        <Card title="Typography">
          <Text className="type--body-md uppercase text-text-secondary">Font family</Text>
          <Text className="font-poppins-semibold text-[44px] leading-[56px] text-text-primary">Poppins</Text>
          <Text className="type--body-md mb-4 text-text-secondary">
            Poppins is a modern, geometric sans-serif typeface that provides excellent readability and a friendly
            personality.
          </Text>

          {(Object.keys(typeScale) as TypeStyleName[]).map((key) => {
            const style = typeScale[key];
            return (
              <View key={key} className="flex-row items-center border-t border-border py-3">
                <Text className={`w-[104px] text-text-primary ${typeClassNames[key]}`}>{style.label}</Text>
                <Text className="type--caption flex-1 text-text-secondary">{style.usage}</Text>
                <Text className="type--caption text-right text-text-secondary">
                  {style.fontSize}px · {weightLabels[style.weight]} · {style.lineHeight}
                </Text>
              </View>
            );
          })}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface },
  content: { padding: 20 },
  logo: { width: 110, height: 110 },
});
