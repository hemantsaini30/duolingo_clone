import { Image } from "expo-image";
import type { BottomTabBarProps } from "expo-router/js-tabs";
import { useEffect, useState } from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { images } from "@/constants/images";
import { colors } from "@/theme";

// The icon and the title of each tab. The key is the route file name inside app/(tabs)/
const tabs: Record<string, { title: string; icon: number }> = {
  index: { title: "Home", icon: images.iconTabHome },
  learn: { title: "Learn", icon: images.iconTabLearn },
  "ai-teacher": { title: "AI Teacher", icon: images.iconTabAiTeacher },
  chat: { title: "Chat", icon: images.iconTabChat },
  profile: { title: "Profile", icon: images.iconTabProfile },
};

const CIRCLE_SIZE = 54;

export default function TabBar({ state, navigateToTab, emitter, insets }: BottomTabBarProps) {
  // Width of one tab. It is measured, so the circle fits any screen size
  const [tabWidth, setTabWidth] = useState(0);

  // The circle position is stored as a tab number (0, 1, 2...) and animated with a spring
  const activePosition = useSharedValue(state.index);

  useEffect(() => {
    activePosition.value = withSpring(state.index, { damping: 18, stiffness: 180 });
  }, [state.index, activePosition]);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: activePosition.value * tabWidth + (tabWidth - CIRCLE_SIZE) / 2 }],
  }));

  const onTabPress = (routeKey: string, focused: boolean) => {
    const event = emitter.emit({ type: "tabPress", target: routeKey, canPreventDefault: true });

    if (!focused && !event.defaultPrevented) {
      navigateToTab(routeKey);
    }
  };

  return (
    <View className="bg-background px-4 pt-2" style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
      <View className="tab-bar" style={styles.shadow}>
        <View
          className="h-full flex-row"
          onLayout={(event) => setTabWidth(event.nativeEvent.layout.width / state.routes.length)}
        >
          {/* The purple circle that slides behind the active tab */}
          <Animated.View
            pointerEvents="none"
            style={[styles.circle, { opacity: tabWidth > 0 ? 1 : 0 }, circleStyle]}
          />

          {state.routes.map((route, index) => {
            const tab = tabs[route.name];
            const focused = state.index === index;

            return (
              <TouchableOpacity
                key={route.key}
                activeOpacity={0.7}
                onPress={() => onTabPress(route.key, focused)}
                accessibilityRole="tab"
                accessibilityLabel={tab.title}
                accessibilityState={{ selected: focused }}
                className="tab-bar__item"
              >
                <Image
                  source={tab.icon}
                  style={styles.icon}
                  tintColor={focused ? colors.background : colors.textSecondary}
                />
                {/* The active tab shows only the icon, inside the circle */}
                {!focused && <Text className="tab-bar__label">{tab.title}</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

// Animated.View, expo-image and shadows need `style` (not className)
const styles = StyleSheet.create({
  circle: {
    position: "absolute",
    top: (72 - 2 - CIRCLE_SIZE) / 2,
    left: 0,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: colors.linguaDeepPurple,
  },
  icon: { width: 24, height: 24 },
  shadow: Platform.select({
    ios: {
      shadowColor: colors.textPrimary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },
    default: { elevation: 8 },
  }),
});
