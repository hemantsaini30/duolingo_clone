import { Image } from "expo-image";
import { Text, TouchableOpacity, View } from "react-native";

import { images } from "@/constants/images";

type PlanItemProps = {
  icon: number;
  iconClassName: string; // Background color of the icon box, e.g. "bg-lingua-deep-purple"
  title: string;
  subtitle: string;
  done: boolean;
};

// One row of "Today's plan": icon, title + subtitle and a check circle on the right
export default function PlanItem({ icon, iconClassName, title, subtitle, done }: PlanItemProps) {
  return (
    <TouchableOpacity activeOpacity={0.7} className="plan-item">
      <View className={`plan-item__icon ${iconClassName}`}>
        <Image source={icon} style={{ width: 24, height: 24 }} contentFit="contain" />
      </View>
      <View className="ml-4 flex-1">
        <Text className="plan-item__title">{title}</Text>
        <Text className="plan-item__subtitle">{subtitle}</Text>
      </View>
      <View className={done ? "plan-item__check plan-item__check--done" : "plan-item__check"}>
        {done && <Image source={images.iconCheck} style={{ width: 16, height: 16 }} />}
      </View>
    </TouchableOpacity>
  );
}
