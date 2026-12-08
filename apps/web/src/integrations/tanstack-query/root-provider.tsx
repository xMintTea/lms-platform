import type { ReactNode } from 'react'
import { QueryClient } from '@tanstack/react-query'
import { createTRPCClient, httpBatchLink, type TRPCLink } from '@trpc/client'
import { observable } from '@trpc/server/observable'
import { createTRPCOptionsProxy } from '@trpc/tanstack-react-query'

import type { TRPCRouter } from '#/integrations/trpc/router'
import { TRPCProvider } from '#/integrations/trpc/react'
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
} from '../../data/mockData'

function resolveFallback(path: string, input: any): any {
  switch (path) {
    case 'courses.list':
      return courses
    case 'courses.byId':
      return {
        course: courses.find((c) => c.id === input?.id) ?? null,
        modules: courseModules[input?.id] ?? [],
      }
    case 'courses.catalog':
      return { courses: catalogCourses, categories: courseCategories }
    case 'courses.enroll': {
      const target = catalogCourses.find((c) => c.id === input?.courseId)
      if (target) {
        target.alreadyEnrolled = true
        if (!courses.some((c) => c.id === target.id)) {
          courses.push({
            id: target.id,
            name: target.name,
            code: target.code,
            description: target.description,
            instructor: target.instructor,
            progress: 0,
            color: target.color,
            enrolled: target.enrolled + 1,
            imageUrl: target.imageUrl,
          })
        }
      }
      return { success: true }
    }
    case 'assignments.byId':
      return {
        assignment: assignments.find((a) => a.id === input?.assignmentId) ?? null,
        course: courses.find((c) => c.id === input?.courseId) ?? null,
      }
    case 'assignments.submit':
      return { success: true }
    case 'quizzes.byId':
      return {
        quiz: quizzes.find((q) => q.id === input?.quizId && q.courseId === input?.courseId) ?? null,
        course: courses.find((c) => c.id === input?.courseId) ?? null,
      }
    case 'videos.byId':
      return {
        video: videos.find((v) => v.id === input?.videoId && v.courseId === input?.courseId) ?? null,
        course: courses.find((c) => c.id === input?.courseId) ?? null,
        courseVideos: videos.filter((v) => v.courseId === input?.courseId),
      }
    case 'resources.byId':
      return {
        resource: resources.find((r) => r.id === input?.resourceId && r.courseId === input?.courseId) ?? null,
        course: courses.find((c) => c.id === input?.courseId) ?? null,
        courseResources: resources.filter((r) => r.courseId === input?.courseId),
      }
    case 'grades.list':
      return grades
    case 'profile.get':
      return { userProfile, courses, grades, userFiles }
    case 'teacher.dashboard':
      return { students, courses, studentGroups }
    case 'schedule.get':
      return { scheduleEntries, lessonSlots, weekDays, studentGroups, teacherNames }
    case 'announcements.list':
      return announcements
    case 'chat.byCourse':
      return {
        course: courses.find((c) => c.id === input?.courseId) ?? null,
        messages: chatMessages.filter((m) => m.courseId === input?.courseId),
      }
    case 'chat.send': {
      const msg = {
        id: `msg_${Date.now()}`,
        courseId: input?.courseId ?? 'cs101',
        authorId: 's001',
        authorName: userProfile.name,
        authorRole: 'student' as const,
        authorAvatar: userProfile.avatarUrl,
        content: input?.content ?? '',
        timestamp: new Date().toISOString(),
      }
      chatMessages.push(msg)
      return msg
    }
    default:
      return null
  }
}

const isStaticDemo =
  import.meta.env.VITE_STATIC_DEMO === 'true' ||
  (typeof window !== 'undefined' && window.location.hostname.includes('github.io'))

const hybridLink: TRPCLink<TRPCRouter> = (runtime) => {
  const http = httpBatchLink({ url: 'http://localhost:4000/trpc' })(runtime)

  return ({ op, next }) => {
    if (isStaticDemo) {
      return observable((observer) => {
        const data = resolveFallback(op.path, op.input)
        observer.next({ result: { type: 'data', data } })
        observer.complete()
      })
    }

    return http({ op, next })
  }
}

export const trpcClient = createTRPCClient<TRPCRouter>({
  links: [hybridLink],
})

export function getContext() {
  const queryClient = new QueryClient()

  const serverHelpers = createTRPCOptionsProxy({
    client: trpcClient,
    queryClient,
  })

  return {
    queryClient,
    trpc: serverHelpers,
  }
}

export default function TanstackQueryProvider({
  children,
  context,
}: {
  children: ReactNode
  context: ReturnType<typeof getContext>
}) {
  return (
    <TRPCProvider trpcClient={trpcClient} queryClient={context.queryClient}>
      {children}
    </TRPCProvider>
  )
}
