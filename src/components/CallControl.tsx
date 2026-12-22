import { Image } from "expo-image";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type CallControlProps = {
  label: string;
  icon: number;
  iconColor?: string; // Only needed when the icon file has another color
  variant?: "default" | "end";
  selected?: boolean; // For on/off buttons
  onPress: () => void;
};

// Round button with a label, used in the row of lesson call controls
export default function CallControl({ label, icon, iconColor, variant = "default", selected, onPress }: CallControlProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      className="call-control"
    >
      <View className={variant === "end" ? "call-control__circle call-control__circle--end" : "call-control__circle"}>
        <Image source={icon} tintColor={iconColor} style={variant === "end" ? styles.endIcon : styles.icon} />
      </View>
      <Text className="call-control__label">{label}</Text>
    </TouchableOpacity>
  );
}

// expo-image needs `style` (not className)
const styles = StyleSheet.create({
  icon: { width: 30, height: 30 },
  endIcon: { width: 40, height: 40 },
});
