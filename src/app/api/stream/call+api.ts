import { AGENT_USER_ID, LESSON_CALL_TYPE } from "@/constants/call";
import { getLanguageById } from "@/data/languages";
import { getLessonById } from "@/data/lessons";
import { errorResponse, getStreamServer, getUserId } from "@/lib/streamServer";
import type { StreamCallRequest, StreamCallResponse } from "@/types/stream";

// Creates a new audio call for one lesson session
export async function POST(request: Request) {
  try {
    const userId = await getUserId(request);
    if (!userId) return Response.json({ error: "Please sign in again" }, { status: 401 });

    const { lessonId, languageId } = (await request.json()) as StreamCallRequest;
    const lesson = getLessonById(lessonId);
    const language = lesson ? getLanguageById(lesson.languageId) : undefined;
    if (!lesson || !language || lesson.languageId !== languageId) {
      return Response.json({ error: "Lesson not found" }, { status: 404 });
    }

    const { stream } = getStreamServer();
    const callType = LESSON_CALL_TYPE;
    // A new id every time, because an ended call cannot be joined again
    const callId = `lesson-${crypto.randomUUID()}`;

    // The teacher has to exist as a user before it can be a member
    await stream.upsertUsers([{ id: AGENT_USER_ID, name: "AI Teacher" }]);

    const call = stream.video.call(callType, callId);
    await call.getOrCreate({
      data: {
        created_by_id: userId,
        // In an audio room these roles decide who may publish audio
        members: [
          { user_id: userId, role: "host" },
          { user_id: AGENT_USER_ID, role: "admin" },
        ],
        settings_override: {
          // The microphone only opens while the learner holds the talk button
          audio: { default_device: "speaker", mic_default_on: false },
        },
        // The AI teacher reads this to know which lesson to teach
        custom: {
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          languageId: language.id,
          languageName: language.name,
          goal: lesson.goal,
          vocabulary: lesson.vocabulary,
          phrases: lesson.phrases,
          teacherPrompt: lesson.teacherPrompt,
        },
      },
    });
    // Audio rooms start in "backstage". Going live opens the room.
    await call.goLive();

    return Response.json({ callType, callId } satisfies StreamCallResponse);
  } catch (error) {
    return errorResponse(error);
  }
}
