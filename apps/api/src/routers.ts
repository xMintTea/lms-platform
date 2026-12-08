import { z } from 'zod';
import { router, publicProcedure } from './trpc';
import {
  courses,
  courseModules,
  assignments,
  grades,
  userProfile,
  videos,
  resources,
  quizzes,
  students,
  studentGroups,
  catalogCourses,
  courseCategories,
  chatMessages,
  userFiles,
  announcements,
  lessonSlots,
  weekDays,
  scheduleEntries,
  teacherNames,
} from './data/mockData';

export const appRouter = router({
  courses: router({
    list: publicProcedure.query(() => courses),
    byId: publicProcedure
      .input(z.object({ id: z.string() }))
      .query(({ input }) => ({
        course: courses.find((c) => c.id === input.id) ?? null,
        modules: courseModules[input.id] ?? [],
      })),
    catalog: publicProcedure.query(() => ({
      courses: catalogCourses,
      categories: courseCategories,
    })),
  }),

  assignments: router({
    byId: publicProcedure
      .input(z.object({ courseId: z.string(), assignmentId: z.string() }))
      .query(({ input }) => ({
        assignment: assignments.find((a) => a.id === input.assignmentId) ?? null,
        course: courses.find((c) => c.id === input.courseId) ?? null,
      })),
    submit: publicProcedure
      .input(
        z.object({
          assignmentId: z.string(),
          text: z.string().optional(),
          fileName: z.string().optional(),
        })
      )
      .mutation(({ input }) => {
        const item = assignments.find((a) => a.id === input.assignmentId);
        if (item) item.submitted = true;
        return { success: true };
      }),
  }),

  quizzes: router({
    byId: publicProcedure
      .input(z.object({ courseId: z.string(), quizId: z.string() }))
      .query(({ input }) => ({
        quiz: quizzes.find((q) => q.id === input.quizId && q.courseId === input.courseId) ?? null,
        course: courses.find((c) => c.id === input.courseId) ?? null,
      })),
  }),

  videos: router({
    byId: publicProcedure
      .input(z.object({ courseId: z.string(), videoId: z.string() }))
      .query(({ input }) => ({
        video: videos.find((v) => v.id === input.videoId && v.courseId === input.courseId) ?? null,
        course: courses.find((c) => c.id === input.courseId) ?? null,
        courseVideos: videos.filter((v) => v.courseId === input.courseId),
      })),
  }),

  resources: router({
    byId: publicProcedure
      .input(z.object({ courseId: z.string(), resourceId: z.string() }))
      .query(({ input }) => ({
        resource: resources.find((r) => r.id === input.resourceId && r.courseId === input.courseId) ?? null,
        course: courses.find((c) => c.id === input.courseId) ?? null,
        courseResources: resources.filter((r) => r.courseId === input.courseId),
      })),
  }),

  grades: router({
    list: publicProcedure.query(() => grades),
  }),

  profile: router({
    get: publicProcedure.query(() => ({
      userProfile,
      courses,
      grades,
      userFiles,
    })),
  }),

  teacher: router({
    dashboard: publicProcedure.query(() => ({
      students,
      courses,
      studentGroups,
    })),
  }),

  schedule: router({
    get: publicProcedure.query(() => ({
      scheduleEntries,
      lessonSlots,
      weekDays,
      studentGroups,
      teacherNames,
    })),
  }),

  announcements: router({
    list: publicProcedure.query(() => announcements),
  }),

  chat: router({
    byCourse: publicProcedure
      .input(z.object({ courseId: z.string() }))
      .query(({ input }) => ({
        course: courses.find((c) => c.id === input.courseId) ?? null,
        messages: chatMessages.filter((m) => m.courseId === input.courseId),
      })),
    send: publicProcedure
      .input(z.object({ courseId: z.string(), content: z.string().min(1) }))
      .mutation(({ input }) => {
        const msg = {
          id: `msg_${Date.now()}`,
          courseId: input.courseId,
          authorId: 's001',
          authorName: userProfile.name,
          authorRole: 'student' as const,
          authorAvatar: userProfile.avatarUrl,
          content: input.content,
          timestamp: new Date().toISOString(),
        };
        chatMessages.push(msg);
        return msg;
      }),
  }),
});

export type AppRouter = typeof appRouter;
