import { pgTable, text, integer, real, boolean, timestamp, jsonb } from 'drizzle-orm/pg-core';

// ─── Better Auth Core Tables + RBAC ───────────────────────────────────────────

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('email_verified').notNull().default(true),
  image: text('image'),
  role: text('role', { enum: ['student', 'teacher', 'admin'] }).notNull().default('student'),
  groupName: text('group_name'),
  year: text('year'),
  major: text('major'),
  gpa: real('gpa'),
  enrolledCourses: jsonb('enrolled_courses').$type<string[]>().default([]),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
});

export const session = pgTable('session', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: text('token').notNull().unique(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
});

export const account = pgTable('account', {
  id: text('id').primaryKey(),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  password: text('password'),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  createdAt: timestamp('created_at').notNull(),
  updatedAt: timestamp('updated_at').notNull(),
});

export const verification = pgTable('verification', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at'),
  updatedAt: timestamp('updated_at'),
});

// ─── LMS Domain Tables ────────────────────────────────────────────────────────

export const courses = pgTable('courses', {
  id: text('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  instructor: text('instructor').notNull(),
  progress: integer('progress').notNull().default(0),
  color: text('color').notNull().default('bg-blue-500'),
  enrolled: integer('enrolled').notNull().default(0),
  capacity: integer('capacity').notNull().default(150),
  imageUrl: text('image_url').notNull(),
  credits: integer('credits').notNull().default(3),
  category: text('category').notNull().default('Computer Science'),
  schedule: text('schedule').notNull().default('Mon/Wed 10:00–11:40'),
  prerequisites: jsonb('prerequisites').$type<string[]>().notNull().default([]),
  rating: real('rating').notNull().default(4.8),
  tags: jsonb('tags').$type<string[]>().notNull().default([]),
  isEnrolled: boolean('is_enrolled').notNull().default(false),
});

export interface ModuleActivityItem {
  id: string;
  type: 'assignment' | 'quiz' | 'resource' | 'forum' | 'video';
  title: string;
  dueDate?: string;
  completed: boolean;
  grade?: number;
}

export const courseModules = pgTable('course_modules', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  orderIndex: integer('order_index').notNull().default(0),
  activities: jsonb('activities').$type<ModuleActivityItem[]>().notNull().default([]),
});

export const assignments = pgTable('assignments', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  dueDate: text('due_date').notNull(),
  maxPoints: integer('max_points').notNull(),
  submitted: boolean('submitted').notNull().default(false),
  grade: integer('grade'),
  feedback: text('feedback'),
});

export const videos = pgTable('videos', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  videoUrl: text('video_url').notNull(),
  thumbnailUrl: text('thumbnail_url').notNull(),
  duration: text('duration').notNull(),
  transcript: text('transcript'),
});

export const resources = pgTable('resources', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  type: text('type', { enum: ['pdf', 'link', 'document', 'spreadsheet'] }).notNull(),
  url: text('url').notNull(),
  fileSize: text('file_size'),
  author: text('author').notNull(),
  uploadedAt: text('uploaded_at').notNull(),
  content: text('content'),
});

export interface QuizQuestionItem {
  id: string;
  type: 'single' | 'multiple' | 'matching' | 'fill' | 'text';
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  pairs?: { left: string; right: string }[];
  blanks?: { sentence: string; answer: string }[];
  points: number;
}

export const quizzes = pgTable('quizzes', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  description: text('description').notNull(),
  timeLimit: integer('time_limit').notNull(),
  maxAttempts: integer('max_attempts').notNull(),
  questions: jsonb('questions').$type<QuizQuestionItem[]>().notNull().default([]),
});

export const submissions = pgTable('submissions', {
  id: text('id').primaryKey(),
  studentId: text('student_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  assignmentId: text('assignment_id').notNull(),
  assignmentTitle: text('assignment_title').notNull(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  type: text('type', { enum: ['assignment', 'quiz'] }).notNull().default('assignment'),
  maxPoints: integer('max_points').notNull(),
  grade: integer('grade'),
  submitted: boolean('submitted').notNull().default(true),
  submittedAt: text('submitted_at'),
  feedback: text('feedback'),
});

export const studentActivities = pgTable('student_activities', {
  id: text('id').primaryKey(),
  studentId: text('student_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  activityId: text('activity_id').notNull(),
  title: text('title').notNull(),
  type: text('type', { enum: ['assignment', 'quiz', 'video', 'resource', 'forum'] }).notNull(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  completed: boolean('completed').notNull().default(false),
  completedAt: text('completed_at'),
});

export const userFiles = pgTable('user_files', {
  id: text('id').primaryKey(),
  userId: text('user_id').notNull().references(() => user.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  type: text('type', { enum: ['pdf', 'code', 'document', 'image', 'archive'] }).notNull(),
  size: text('size').notNull(),
  courseId: text('course_id'),
  uploadedAt: text('uploaded_at').notNull(),
  url: text('url').notNull(),
});

export const announcements = pgTable('announcements', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  summary: text('summary').notNull(),
  content: text('content').notNull(),
  author: text('author').notNull(),
  authorRole: text('author_role').notNull(),
  authorAvatar: text('author_avatar').notNull(),
  category: text('category', { enum: ['academic', 'event', 'admin', 'alert', 'sports'] }).notNull(),
  imageUrl: text('image_url'),
  publishedAt: text('published_at').notNull(),
  pinned: boolean('pinned').notNull().default(false),
  tags: jsonb('tags').$type<string[]>().notNull().default([]),
});

export const scheduleEntries = pgTable('schedule_entries', {
  id: text('id').primaryKey(),
  group: text('group_name').notNull(),
  dayOfWeek: integer('day_of_week').notNull(),
  slot: integer('slot').notNull(),
  courseCode: text('course_code').notNull(),
  courseName: text('course_name').notNull(),
  teacherName: text('teacher_name').notNull(),
  auditory: text('auditory').notNull(),
  type: text('type', { enum: ['lecture', 'seminar', 'lab', 'practice'] }).notNull(),
});

export const chatMessages = pgTable('chat_messages', {
  id: text('id').primaryKey(),
  courseId: text('course_id').notNull().references(() => courses.id, { onDelete: 'cascade' }),
  authorId: text('author_id').notNull(),
  authorName: text('author_name').notNull(),
  authorRole: text('author_role', { enum: ['student', 'teacher'] }).notNull(),
  authorAvatar: text('author_avatar').notNull(),
  content: text('content').notNull(),
  timestamp: text('timestamp').notNull(),
  edited: boolean('edited').default(false),
});
