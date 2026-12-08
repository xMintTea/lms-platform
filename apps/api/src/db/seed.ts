import { db, pgClient } from './index';
import {
  user,
  session,
  account,
  courses,
  courseModules,
  assignments,
  videos,
  resources,
  quizzes,
  submissions,
  studentActivities,
  userFiles,
  announcements,
  scheduleEntries,
  chatMessages,
} from './schema';
import {
  courses as enrolledCourses,
  catalogCourses,
  courseModules as mockModules,
  assignments as mockAssignments,
  videos as mockVideos,
  resources as mockResources,
  quizzes as mockQuizzes,
  students,
  teacherNames,
  userFiles as mockUserFiles,
  announcements as mockAnnouncements,
  scheduleEntries as mockSchedule,
  chatMessages as mockChat,
} from '../data/mockData';

async function seed() {
  console.log('🌱 Seeding full PostgreSQL database via PGlite...');
  const now = new Date();
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  // 1. Преподаватели (role: teacher)
  for (let i = 0; i < teacherNames.length; i++) {
    const name = teacherNames[i];
    const email = name.toLowerCase().replace(/[^a-z]/g, '.') + '@university.edu';
    await db
      .insert(user)
      .values({
        id: `teacher_${i + 1}`,
        name,
        email,
        emailVerified: true,
        role: 'teacher',
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();
  }

  // 2. Студенты + BetterAuth аккаунты и сессии
  for (let i = 0; i < students.length; i++) {
    const s = students[i];
    await db
      .insert(user)
      .values({
        id: s.id,
        name: s.name,
        email: s.email,
        emailVerified: true,
        image: s.avatarUrl,
        role: 'student',
        groupName: s.group,
        year: s.year,
        major: s.major,
        gpa: s.gpa,
        enrolledCourses: s.enrolledCourses,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();

    await db
      .insert(account)
      .values({
        id: `acc_${s.id}`,
        accountId: s.email,
        providerId: 'credential',
        userId: s.id,
        password: '$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHQ$hashed_password_stub',
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();

    await db
      .insert(session)
      .values({
        id: `sess_${s.id}`,
        userId: s.id,
        token: `ba_tok_${s.id}_${Math.random().toString(36).substring(2, 15)}`,
        expiresAt: nextWeek,
        ipAddress: `192.168.1.${10 + i}`,
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131.0',
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();
  }

  // 3. Все 12 курсов (объединяем данные из catalogCourses и прогресс из enrolledCourses)
  for (const cat of catalogCourses) {
    const enrolledInfo = enrolledCourses.find((c) => c.id === cat.id);
    await db
      .insert(courses)
      .values({
        id: cat.id,
        code: cat.code,
        name: cat.name,
        description: cat.description,
        instructor: cat.instructor,
        progress: enrolledInfo?.progress ?? 0,
        color: cat.color,
        enrolled: cat.enrolled,
        capacity: cat.capacity,
        imageUrl: cat.imageUrl,
        credits: cat.credits,
        category: cat.category,
        schedule: cat.schedule,
        prerequisites: cat.prerequisites,
        rating: cat.rating,
        tags: cat.tags,
        isEnrolled: Boolean(cat.alreadyEnrolled || enrolledInfo),
      })
      .onConflictDoNothing();
  }

  // 4. Модули курсов
  for (const [courseId, mods] of Object.entries(mockModules)) {
    for (let i = 0; i < mods.length; i++) {
      const m = mods[i];
      await db
        .insert(courseModules)
        .values({
          id: `${courseId}_${m.id}`,
          courseId,
          title: m.title,
          orderIndex: i,
          activities: m.activities,
        })
        .onConflictDoNothing();
    }
  }

  // 5. Задания, видео, ресурсы, тесты
  for (const a of mockAssignments) {
    await db.insert(assignments).values(a).onConflictDoNothing();
  }
  for (const v of mockVideos) {
    await db.insert(videos).values(v).onConflictDoNothing();
  }
  for (const r of mockResources) {
    await db.insert(resources).values(r).onConflictDoNothing();
  }
  for (const q of mockQuizzes) {
    await db.insert(quizzes).values(q).onConflictDoNothing();
  }

  // 6. Оценки/сдачи и активности всех студентов
  let subIdx = 1;
  let actIdx = 1;
  for (const s of students) {
    for (const g of s.grades) {
      await db
        .insert(submissions)
        .values({
          id: `sub_${subIdx++}`,
          studentId: s.id,
          assignmentId: g.assignmentId,
          assignmentTitle: g.assignmentTitle,
          courseId: g.courseId,
          type: g.type,
          maxPoints: g.maxPoints,
          grade: g.grade,
          submitted: g.submitted,
          submittedAt: g.submittedAt,
          feedback: g.feedback,
        })
        .onConflictDoNothing();
    }

    for (const act of s.activities) {
      await db
        .insert(studentActivities)
        .values({
          id: `act_${actIdx++}`,
          studentId: s.id,
          activityId: act.activityId,
          title: act.title,
          type: act.type,
          courseId: act.courseId,
          completed: act.completed,
          completedAt: act.completedAt,
        })
        .onConflictDoNothing();
    }
  }

  // 7. Файлы текущего студента (s001)
  for (const f of mockUserFiles) {
    await db
      .insert(userFiles)
      .values({
        ...f,
        userId: 's001',
      })
      .onConflictDoNothing();
  }

  // 8. Объявления, расписание и сообщения чата
  for (const ann of mockAnnouncements) {
    await db
      .insert(announcements)
      .values({
        ...ann,
        pinned: Boolean(ann.pinned),
      })
      .onConflictDoNothing();
  }
  for (const sch of mockSchedule) {
    await db.insert(scheduleEntries).values(sch).onConflictDoNothing();
  }
  for (const msg of mockChat) {
    await db.insert(chatMessages).values(msg).onConflictDoNothing();
  }

  console.log('✅ All 15 PostgreSQL tables seeded successfully!');
  await pgClient.close();
}

seed();
