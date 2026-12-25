<div align="center">

<img src="assets/images/moscot-logo.png" alt="Muolingo fox mascot" width="110" />

# Muolingo

**A Duolingo-inspired language learning app with a live AI voice teacher.**

Built with Expo and React Native. Pick a language, open a lesson, hold the button and talk.

![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo)
![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![NativeWind 5](https://img.shields.io/badge/NativeWind-5-38BDF8?logo=tailwindcss&logoColor=white)
![Python](https://img.shields.io/badge/AI%20agent-Python-3776AB?logo=python&logoColor=white)

</div>

## Screenshots

| Onboarding | Sign up | Sign in | Choose a language |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/onboarding.png" width="200" alt="Onboarding screen" /> | <img src="docs/screenshots/sign-up.png" width="200" alt="Sign up screen" /> | <img src="docs/screenshots/sign-in.png" width="200" alt="Sign in screen" /> | <img src="docs/screenshots/language.png" width="200" alt="Language selection screen" /> |

| Home | Lessons | AI teacher | Live lesson |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/home.png" width="200" alt="Home screen with daily goal and today's plan" /> | <img src="docs/screenshots/lessons.png" width="200" alt="Lesson list" /> | <img src="docs/screenshots/ai-teacher-ready.png" width="200" alt="AI teacher lesson before the call" /> | <img src="docs/screenshots/ai-teacher-live.png" width="200" alt="Live AI teacher call with captions" /> |

## Features

- **Live AI voice teacher.** Each lesson is a real-time audio call with a teacher powered by Gemini Live and Stream Vision Agents.
- **Push to talk.** The teacher listens only while you hold the button.
- **Live captions** for both the teacher and the learner.
- **Six languages.** Spanish, French, Japanese, Korean, German and Chinese, with 42 beginner (A1) lessons.
- **Authentication with Clerk.** Email verification codes, plus Google, Facebook and Apple sign-in.
- **Home dashboard** with daily XP goal, streak, current course and today's plan.
- **Lesson path** showing completed, in-progress and upcoming lessons.
- **Saved language choice** that survives app restarts.
- **Product analytics** with PostHog (optional).

## Tech stack

| Area | Tools |
| --- | --- |
| App | Expo SDK 58, React Native, TypeScript, Expo Router |
| Styling | NativeWind 5 (Tailwind CSS), Reanimated |
| State | Zustand, AsyncStorage |
| Auth | Clerk |
| Real-time audio | Stream Video |
| AI teacher | Stream Vision Agents (Python), Gemini Live |
| Server | Expo Router API routes |
| Analytics | PostHog |

## How the AI teacher works

```mermaid
sequenceDiagram
    participant App as Mobile app
    participant API as Expo API routes
    participant Stream as Stream audio room
    participant Agent as Vision Agent (Python)
    participant Gemini as Gemini Live

    App->>API: Start lesson (Clerk session token)
    API->>Stream: Create call with the lesson content
    App->>Stream: Join call
    App->>API: Invite the teacher
    API->>Agent: Start a session for this call
    Agent->>Stream: Join as "AI Teacher"
    Agent->>Gemini: Lesson instructions and learner audio
    Gemini-->>Agent: Teacher voice and transcript
    Agent-->>App: Voice and live captions through Stream
```

Secret keys stay on the server. The app only receives short-lived Stream user tokens, and the API routes check the Clerk session before doing anything.

## Getting started

### Prerequisites

- Node.js 22
- Python 3.10 or newer
- Android Studio with an emulator or a device (or Xcode on macOS for iOS)
- Accounts and keys for [Clerk](https://clerk.com), [Stream](https://getstream.io) and [Google AI Studio](https://aistudio.google.com) (Gemini). [PostHog](https://posthog.com) is optional.

The app uses native modules (WebRTC), so it **does not run in Expo Go**. You need a development build.

### 1. Install

```bash
git clone https://github.com/hemantsaini30/duolingo_clone.git
cd duolingo_clone
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

| Variable | Used for |
| --- | --- |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk in the app |
| `CLERK_SECRET_KEY` | Verifying users in the API routes (server only) |
| `STREAM_API_KEY`, `STREAM_SECRET_KEY` | Stream calls and tokens (server only) |
| `GEMINI_API_KEY` | The AI teacher |
| `VISION_AGENT_URL` | Where the agent server runs (default `http://127.0.0.1:8000`) |
| `POSTHOG_PROJECT_TOKEN`, `POSTHOG_HOST` | Analytics (optional) |

For social sign-in, enable the providers in the Clerk Dashboard and add the app's redirect URL under **Native applications → Allowlist for mobile SSO redirect**. The URL is printed in the dev console when you tap a social button.

### 3. Start the AI teacher

Windows (PowerShell):

```powershell
cd vision-agent
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\python main.py serve
```

macOS / Linux:

```bash
cd vision-agent
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python main.py serve
```

More details are in [vision-agent/README.md](vision-agent/README.md).

### 4. Run the app

In a second terminal, from the project root:

```bash
npm run android   # or: npm run ios
```

After the first build, `npm start` is enough to start the dev server again.

## Project structure

```txt
src/
  app/          Screens and API routes (Expo Router)
    (auth)/     Sign in and sign up
    (tabs)/     Home, Learn, AI Teacher, Chat, Profile
    api/        Stream token, call and agent endpoints
  components/   Reusable UI
  constants/    Image imports and shared call constants
  data/         Languages, units and lessons
  hooks/        Auth flow, lesson call, teacher agent, captions
  lib/          Stream, agent server and PostHog helpers
  store/        Zustand stores
  theme/        Colors and typography
  types/        Shared TypeScript types
vision-agent/   Python AI teacher
```

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the dev server |
| `npm run android` | Build and run on Android |
| `npm run ios` | Build and run on iOS |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with TypeScript |

## Current scope and roadmap

This is a learning project. Version 1 focuses on onboarding, the lesson path and the live voice lesson. Still to come:

- The **AI Teacher** and **Chat** tabs and the **Practice** section are placeholders. Voice lessons open from the **Learn** tab.
- XP, streak and lesson completion are sample values and are not saved yet.
- The speaking, pronunciation and grammar ratings are sample feedback.
- Multiple-choice and translation activities are defined in the lesson data but not yet playable.
- The video call button on the home screen is not wired up; lessons are audio only.

The app has been run on Android. iOS has not been tested.

## Troubleshooting

**Android build fails on Windows with `ninja: mkdir ... No such file or directory`.** The native build paths exceed 260 characters. Enable Windows long paths (`LongPathsEnabled`) and use ninja 1.12 or newer in the Android SDK's CMake folder.

**The teacher never joins.** Check that `python main.py serve` is running and that `http://127.0.0.1:8000/ready` responds.

## Disclaimer

An educational project inspired by Duolingo. It is not affiliated with or endorsed by Duolingo. Lesson thumbnails are placeholder photos from [Unsplash](https://unsplash.com).
