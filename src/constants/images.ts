import iconBack from "@/assets/images/icon-back.svg";
import iconBookmark from "@/assets/images/icon-bookmark.svg";
import iconBookmarkFilled from "@/assets/images/icon-bookmark-filled.svg";
import iconLock from "@/assets/images/icon-lock.svg";
import iconMic from "@/assets/images/icon-mic.svg";
import iconMicOff from "@/assets/images/icon-mic-off.svg";
import iconPhoneEnd from "@/assets/images/icon-phone-end.svg";
import iconSpeaker from "@/assets/images/icon-speaker.svg";
import iconSubtitles from "@/assets/images/icon-subtitles.svg";
import teacherRoom from "@/assets/images/teacher-room.svg";
import earth from "@/assets/images/earth.png";
import lessonsHero from "@/assets/images/lessons-hero.png";
import mascotAuth from "@/assets/images/mascot-auth.png";
import mascotLogo from "@/assets/images/moscot-logo.png";
import mascotWelcome from "@/assets/images/mascot-welcome.png";
import palace from "@/assets/images/palace.png";
import streakFire from "@/assets/images/streak-fire.png";
import teacherAvatar from "@/assets/images/teacher-avatar.jpg";
import treasure from "@/assets/images/treasure.png";
import iconApple from "@/assets/images/icon-apple.svg";
import iconBell from "@/assets/images/icon-bell.svg";
import iconCheck from "@/assets/images/icon-check.svg";
import iconEye from "@/assets/images/icon-eye.svg";
import iconEyeOff from "@/assets/images/icon-eye-off.svg";
import iconFacebook from "@/assets/images/icon-facebook.svg";
import iconGoogle from "@/assets/images/icon-google.svg";
import iconHeadphones from "@/assets/images/icon-headphones.svg";
import iconLesson from "@/assets/images/icon-lesson.svg";
import iconNewWords from "@/assets/images/icon-new-words.svg";
import iconTabAiTeacher from "@/assets/images/icon-tab-ai-teacher.svg";
import iconTabChat from "@/assets/images/icon-tab-chat.svg";
import iconTabHome from "@/assets/images/icon-tab-home.svg";
import iconTabLearn from "@/assets/images/icon-tab-learn.svg";
import iconTabProfile from "@/assets/images/icon-tab-profile.svg";
import iconVideo from "@/assets/images/icon-video.svg";

// Small lesson thumbnails: placeholder photos until we have our own in assets/images
const unsplash = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=900&h=800&q=70`;

export const images = {
  lessonGreetings: unsplash("1529156069898-49953e39b3ac"),
  lessonIntroductions: unsplash("1515169067868-5387ec356754"),
  lessonCafe: unsplash("1554118811-1e0d58224f24"),
  lessonDailyLife: unsplash("1484154218962-a197022b5858"),
  lessonTravel: unsplash("1488646953014-85cb44e25828"),
  lessonShopping: unsplash("1483985988355-763728e1935b"),
  iconBack,
  iconBookmark,
  iconBookmarkFilled,
  iconLock,
  iconMic,
  iconMicOff,
  iconPhoneEnd,
  iconSpeaker,
  iconSubtitles,
  teacherRoom,
  lessonsHero,
  earth,
  mascotAuth,
  mascotLogo,
  mascotWelcome,
  palace,
  streakFire,
  teacherAvatar,
  treasure,
  iconApple,
  iconBell,
  iconCheck,
  iconEye,
  iconEyeOff,
  iconFacebook,
  iconGoogle,
  iconHeadphones,
  iconLesson,
  iconNewWords,
  iconTabAiTeacher,
  iconTabChat,
  iconTabHome,
  iconTabLearn,
  iconTabProfile,
  iconVideo,
};
