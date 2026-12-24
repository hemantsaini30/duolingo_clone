import { useUser } from "@clerk/expo";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import PlanItem from "@/components/PlanItem";
import { images } from "@/constants/images";
import { getLanguageById } from "@/data/languages";
import { getCurrentLesson } from "@/data/lessons";
import { getUnitById } from "@/data/units";
import { useLanguageStore } from "@/store/languageStore";
import { useProgressStore } from "@/store/progressStore";
import { colors } from "@/theme";

export default function Index() {
  const { user } = useUser();
  const selectedLanguageId = useLanguageStore((state) => state.selectedLanguage);
  const { xpToday, dailyGoal, streak, completedLessonIds, completedPlanItems, activeLessonId } =
    useProgressStore();

  // The root layout only shows this screen when a language is selected
  const language = selectedLanguageId ? getLanguageById(selectedLanguageId) : undefined;
  const lesson = selectedLanguageId
    ? getCurrentLesson(selectedLanguageId, completedLessonIds, activeLessonId)
    : undefined;
  const unit = lesson ? getUnitById(lesson.unitId) : undefined;

  if (!language || !lesson || !unit) {
    return null;
  }

  // Social sign ups can miss a first name, so fall back to the username or the start of the email
  const name =
    user?.firstName ?? user?.username ?? user?.primaryEmailAddress?.emailAddress.split("@")[0] ?? "there";
  const goalProgress = Math.min(xpToday / dailyGoal, 1);

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header: language flag, greeting, streak and notifications */}
        <View className="h-[40px] flex-row items-center">
          <Link href="/language" asChild>
            <TouchableOpacity activeOpacity={0.7} accessibilityLabel="Change language" className="home-header__flag">
              <Text style={styles.flag}>{language.flag}</Text>
            </TouchableOpacity>
          </Link>
          <Text className="ml-3 flex-1 font-poppins-semibold text-[18px] text-text-primary" numberOfLines={1}>
            {language.greeting}, {name}! 👋
          </Text>
          <View className="flex-row items-center">
            <Image source={images.streakFire} style={styles.streakFire} contentFit="contain" />
            <Text className="ml-0.5 font-poppins-medium text-[17px] text-text-primary">{streak}</Text>
          </View>
          <TouchableOpacity activeOpacity={0.7} accessibilityLabel="Notifications" className="ml-6">
            <Image source={images.iconBell} tintColor={colors.textPrimary} style={styles.bell} />
          </TouchableOpacity>
        </View>

        {/* Daily goal */}
        <View className="home-card home-card--goal mt-5">
          <Text className="font-poppins text-[15px] leading-[22px] text-text-primary">Daily goal</Text>
          <View className="flex-row items-baseline">
            <Text className="font-poppins-bold text-[30px] leading-[40px] text-text-primary">{xpToday}</Text>
            <Text className="ml-2 font-poppins text-[16px] text-text-secondary">/ {dailyGoal} XP</Text>
          </View>
          <View className="mt-1 h-[7px] w-[56%] overflow-hidden rounded-full bg-[#F9E4CB]">
            <View className="h-full rounded-full bg-[#F29A32]" style={{ width: `${goalProgress * 100}%` }} />
          </View>
          <Image source={images.treasure} style={styles.treasure} contentFit="contain" />
        </View>

        {/* Continue learning */}
        <View className="continue-card mt-5">
          <Text className="font-poppins text-[15px] leading-[22px] text-background">Continue learning</Text>
          <Text className="font-poppins-bold text-[28px] leading-[38px] text-background">{language.name}</Text>
          <Text className="font-poppins text-[15px] leading-[22px] text-background/90">
            {unit.level} • Unit {unit.order}
          </Text>
          <TouchableOpacity activeOpacity={0.85} className="continue-card__button">
            <Text className="continue-card__button-label">Continue</Text>
          </TouchableOpacity>
          <Image source={images.palace} style={styles.palace} contentFit="contain" />
        </View>

        {/* Today's plan */}
        <View className="mt-6 flex-row items-center justify-between">
          <Text className="font-poppins-semibold text-[17px] text-text-primary">Today&apos;s plan</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text className="font-poppins-semibold text-[16px] text-lingua-deep-purple">View all</Text>
          </TouchableOpacity>
        </View>
        <View className="mt-[25px] gap-[25px]">
          <PlanItem
            icon={images.iconLesson}
            iconClassName="bg-lingua-deep-purple"
            title="Lesson"
            subtitle={lesson.title}
            done={completedPlanItems.includes("lesson")}
          />
          <PlanItem
            icon={images.iconHeadphones}
            iconClassName="bg-lingua-deep-purple"
            title="AI Conversation"
            subtitle="Talk about your day"
            done={completedPlanItems.includes("conversation")}
          />
          <PlanItem
            icon={images.iconNewWords}
            iconClassName="bg-[#F0706B]"
            title="New words"
            subtitle={`${lesson.vocabulary.length} words`}
            done={completedPlanItems.includes("words")}
          />
        </View>

        {/* Next up: AI video call */}
        <View className="home-card home-card--next-up mt-8">
          <Text className="font-poppins text-[14px] leading-[20px] text-text-secondary">Next up</Text>
          <Text className="font-poppins-bold text-[18px] leading-[26px] text-text-primary">AI Video Call</Text>
          <Text className="font-poppins text-[14px] leading-[20px] text-text-secondary">Practice speaking</Text>

          <View style={styles.avatarHalo} pointerEvents="none" />
          <Image source={images.teacherAvatar} style={styles.avatar} contentFit="cover" />
          <TouchableOpacity activeOpacity={0.85} accessibilityLabel="Start AI video call" style={styles.videoButton}>
            <Image source={images.iconVideo} style={styles.videoIcon} contentFit="contain" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// SafeAreaView, ScrollView, expo-image, absolute image positions and the progress bar width need `style`
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 24 },
  flag: { fontSize: 20 },
  streakFire: { width: 30, height: 30 },
  bell: { width: 24, height: 24 },
  treasure: { position: "absolute", right: 14, top: 8, width: 98, height: 98 },
  palace: { position: "absolute", right: -18, bottom: -20, width: 170, height: 170 },
  avatarHalo: {
    position: "absolute",
    right: 48,
    top: -14,
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(255,255,255,0.6)",
  },
  avatar: {
    position: "absolute",
    right: 58,
    top: 8,
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: colors.background,
  },
  videoButton: {
    position: "absolute",
    right: 12,
    top: 33,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#6AB92F",
  },
  videoIcon: { width: 22, height: 22 },
});
