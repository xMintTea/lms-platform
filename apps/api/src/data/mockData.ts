export interface Course {
  id: string;
  name: string;
  code: string;
  description: string;
  instructor: string;
  progress: number;
  color: string;
  enrolled: number;
  imageUrl: string;
}

export interface Module {
  id: string;
  title: string;
  activities: Activity[];
}

export interface Activity {
  id: string;
  type: 'assignment' | 'quiz' | 'resource' | 'forum' | 'video';
  title: string;
  dueDate?: string;
  completed: boolean;
  grade?: number;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  maxPoints: number;
  submitted: boolean;
  grade?: number;
  feedback?: string;
}

export interface Grade {
  courseId: string;
  courseName: string;
  assignments: {
    name: string;
    grade: number;
    maxPoints: number;
    weight: number;
  }[];
  finalGrade: number;
}

export interface VideoContent {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  duration: string;
  transcript?: string;
}

export interface Resource {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: 'pdf' | 'link' | 'document' | 'spreadsheet';
  url: string;
  fileSize?: string;
  author: string;
  uploadedAt: string;
  content?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'single' | 'multiple' | 'matching' | 'fill' | 'text';
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  pairs?: { left: string; right: string }[];
  blanks?: { sentence: string; answer: string }[];
  points: number;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  timeLimit: number; // минуты
  maxAttempts: number;
  questions: QuizQuestion[];
}

export const courses: Course[] = [
  {
    id: "cs101",
    name: "Введение в информатику",
    code: "ИНФ 101",
    description: "Изучите основы программирования и информатики",
    instructor: "проф. Соколова Анна Викторовна",
    progress: 65,
    color: "bg-blue-500",
    enrolled: 156,
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80"
  },
  {
    id: "math201",
    name: "Математический анализ II",
    code: "МАТ 201",
    description: "Углублённый математический анализ: методы интегрирования и ряды",
    instructor: "доц. Морозов Михаил Сергеевич",
    progress: 45,
    color: "bg-green-500",
    enrolled: 92,
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80"
  },
  {
    id: "eng150",
    name: "Академическое письмо",
    code: "АКАД 150",
    description: "Развитие навыков академического письма и научно-исследовательской работы",
    instructor: "доц. Белова Елена Владимировна",
    progress: 80,
    color: "bg-purple-500",
    enrolled: 134,
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80"
  },
  {
    id: "phys101",
    name: "Физика I",
    code: "ФИЗ 101",
    description: "Классическая механика и термодинамика",
    instructor: "проф. Волков Дмитрий Александрович",
    progress: 30,
    color: "bg-orange-500",
    enrolled: 78,
    imageUrl: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&q=80"
  }
];

export const courseModules: Record<string, Module[]> = {
  cs101: [
    {
      id: "mod1",
      title: "Неделя 1: Введение в программирование",
      activities: [
        { id: "v1", type: "video", title: "Добро пожаловать на ИНФ 101", completed: true },
        { id: "r1", type: "resource", title: "Рабочая программа курса", completed: true },
        { id: "a3", type: "assignment", title: "Задание «Hello World»", dueDate: "2026-01-15", completed: true, grade: 95 }
      ]
    },
    {
      id: "mod2",
      title: "Неделя 2: Переменные и типы данных",
      activities: [
        { id: "v2", type: "video", title: "Введение в переменные", completed: true },
        { id: "q1", type: "quiz", title: "Тест по типам данных", dueDate: "2026-01-22", completed: true, grade: 88 },
        { id: "a6", type: "assignment", title: "Практика по переменным", dueDate: "2026-01-25", completed: false }
      ]
    },
    {
      id: "mod3",
      title: "Неделя 3: Управляющие конструкции",
      activities: [
        { id: "v3", type: "video", title: "Условные операторы и циклы", completed: false },
        { id: "r2", type: "resource", title: "Шпаргалка по управляющим конструкциям", completed: false },
        { id: "q2", type: "quiz", title: "Тест по управляющим конструкциям", dueDate: "2026-02-05", completed: false },
        { id: "a9", type: "assignment", title: "Задание по управляющим конструкциям", dueDate: "2026-02-01", completed: false }
      ]
    }
  ],
  math201: [
    {
      id: "mod1",
      title: "Модуль 1: Методы интегрирования",
      activities: [
        { id: "mv1", type: "video", title: "Интегрирование по частям", completed: true },
        { id: "mr1", type: "resource", title: "Справочник формул интегрирования", completed: true },
        { id: "ma1", type: "assignment", title: "Практикум № 1", dueDate: "2026-01-20", completed: true, grade: 92 }
      ]
    },
    {
      id: "mod2",
      title: "Модуль 2: Приложения интегралов",
      activities: [
        { id: "mv2", type: "video", title: "Площадь между кривыми", completed: false },
        { id: "mq1", type: "quiz", title: "Тест по интегрированию", dueDate: "2026-01-28", completed: false }
      ]
    }
  ]
};

export const assignments: Assignment[] = [
  {
    id: "a3",
    courseId: "cs101",
    title: "Задание «Hello World»",
    description: "Создайте первую программу, которая выводит 'Hello World' в консоль. Загрузите код в виде файла .py.",
    dueDate: "2026-01-15",
    maxPoints: 100,
    submitted: true,
    grade: 95,
    feedback: "Отличная работа! Код чистый и хорошо прокомментирован."
  },
  {
    id: "a6",
    courseId: "cs101",
    title: "Практика по переменным",
    description: "Выполните следующие упражнения:\n1. Создайте переменные различных типов данных\n2. Выполните преобразование типов\n3. Попрактикуйтесь в работе со строками\n\nЗагрузите код с комментариями, объясняющими каждый шаг.",
    dueDate: "2026-01-25",
    maxPoints: 100,
    submitted: false
  },
  {
    id: "a9",
    courseId: "cs101",
    title: "Задание по управляющим конструкциям",
    description: "Напишите программу, использующую условные операторы, циклы и функции для решения следующих задач...",
    dueDate: "2026-02-01",
    maxPoints: 150,
    submitted: false
  }
];

export const grades: Grade[] = [
  {
    courseId: "cs101",
    courseName: "Введение в информатику",
    assignments: [
      { name: "Задание «Hello World»", grade: 95, maxPoints: 100, weight: 10 },
      { name: "Тест по типам данных", grade: 88, maxPoints: 100, weight: 15 },
      { name: "Промежуточный экзамен", grade: 85, maxPoints: 100, weight: 25 }
    ],
    finalGrade: 87.5
  },
  {
    courseId: "math201",
    courseName: "Математический анализ II",
    assignments: [
      { name: "Практикум № 1", grade: 92, maxPoints: 100, weight: 20 },
      { name: "Тест по интегрированию", grade: 78, maxPoints: 100, weight: 15 }
    ],
    finalGrade: 86.2
  },
  {
    courseId: "eng150",
    courseName: "Академическое письмо",
    assignments: [
      { name: "Эссе 1: Аргументативное письмо", grade: 88, maxPoints: 100, weight: 30 },
      { name: "Черновик научной работы", grade: 92, maxPoints: 100, weight: 20 },
      { name: "Задание по рецензированию", grade: 95, maxPoints: 100, weight: 10 }
    ],
    finalGrade: 90.5
  }
];

export const userProfile = {
  name: "Алексей Смирнов",
  email: "alexey.smirnov@university.ru",
  studentId: "С-12345678",
  major: "Информатика и вычислительная техника",
  year: "2 курс",
  gpa: 4.6,
  avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
};

export const videos: VideoContent[] = [
  {
    id: "v1",
    courseId: "cs101",
    title: "Добро пожаловать на ИНФ 101",
    description: "Введение в курс: что вы изучите, как устроен курс и советы для успешного освоения информатики.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    duration: "12:34",
    transcript: `Добро пожаловать на курс «Введение в информатику»! Я профессор Соколова Анна Викторовна, и я буду вашим преподавателем.

В течение следующих 16 недель мы изучим основы программирования, алгоритмы, структуры данных и вычислительное мышление. К концу курса вы будете уметь писать собственные программы и решать реальные задачи с помощью кода.

Давайте начнём с того, что такое информатика на самом деле. Информатика — это не просто компьютеры, это решение задач. Мы используем компьютеры как инструменты для эффективного решения сложных задач.

На этой неделе мы рассмотрим:
— Настройку среды разработки
— Написание первой программы на Python
— Понимание базового ввода и вывода

Помните: ключ к изучению программирования — это практика. Не бойтесь ошибок — каждая ошибка это возможность научиться!`
  },
  {
    id: "v2",
    courseId: "cs101",
    title: "Введение в переменные",
    description: "Изучите переменные, типы данных и способы хранения и обработки информации в программах на Python.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    duration: "18:45",
    transcript: `В этом видео мы рассмотрим одну из самых фундаментальных концепций программирования: переменные.

Переменная — это именованный контейнер, который хранит значение. Представьте её как подписанную коробку, в которой можно хранить информацию и извлекать её позже.

В Python создание переменной простое:
name = "Алиса"
age = 25
height = 5.7
is_student = True

Python — динамически типизированный язык, что означает, что вам не нужно объявлять тип переменной — Python определяет его автоматически на основе присвоенного значения.

У нас есть несколько базовых типов данных:
— Строки (str): текстовые данные, например "Привет, мир"
— Целые числа (int): целые числа, например 42
— Числа с плавающей точкой (float): десятичные числа, например 3.14
— Логические значения (bool): True или False`
  },
  {
    id: "v3",
    courseId: "cs101",
    title: "Условные операторы и циклы",
    description: "Освойте управление потоком выполнения в Python — научитесь принимать решения с помощью условных операторов и повторять действия с помощью циклов.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    duration: "24:10"
  },
  {
    id: "mv1",
    courseId: "math201",
    title: "Интегрирование по частям",
    description: "Подробный разбор метода интегрирования по частям с примерами и приложениями.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    duration: "31:22"
  },
  {
    id: "mv2",
    courseId: "math201",
    title: "Площадь между кривыми",
    description: "Научитесь вычислять площадь областей, ограниченных двумя или более кривыми, с помощью определённых интегралов.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    duration: "27:05"
  }
];

export const resources: Resource[] = [
  {
    id: "r1",
    courseId: "cs101",
    title: "Рабочая программа курса",
    description: "Полная рабочая программа: расписание, система оценивания и правила академической честности.",
    type: "pdf",
    url: "#",
    fileSize: "245 КБ",
    author: "проф. Соколова Анна Викторовна",
    uploadedAt: "2026-01-10",
    content: `# ИНФ 101 — Введение в информатику
## Рабочая программа курса

**Преподаватель:** проф. Соколова Анна Викторовна
**Консультации:** пн/ср 14:00–16:00, ауд. 412
**Email:** a.sokolova@university.ru

### Описание курса
Курс знакомит с фундаментальными концепциями информатики и программирования на Python. Студенты изучают стратегии решения задач, проектирование алгоритмов и базовые практики разработки программного обеспечения.

### Цели обучения
— Писать программы на Python для решения вычислительных задач
— Понимать фундаментальные структуры данных и алгоритмы
— Применять вычислительное мышление к реальным задачам
— Систематически отлаживать и тестировать программы

### Система оценивания
— Задания: 40%
— Тесты: 20%
— Промежуточный экзамен: 20%
— Итоговый проект: 20%

### Академическая честность
Вся сданная работа должна быть выполнена самостоятельно. Совместное обсуждение приветствуется, но код должен быть написан вами.`
  },
  {
    id: "r2",
    courseId: "cs101",
    title: "Шпаргалка по управляющим конструкциям",
    description: "Краткий справочник по управляющим конструкциям Python: if/elif/else, циклы for, циклы while, break/continue.",
    type: "pdf",
    url: "#",
    fileSize: "128 КБ",
    author: "проф. Соколова Анна Викторовна",
    uploadedAt: "2026-01-28",
    content: `# Управляющие конструкции Python — краткий справочник

## Условные операторы if
\`\`\`python
if condition:
    # код
elif another_condition:
    # код
else:
    # код
\`\`\`

## Циклы for
\`\`\`python
for item in collection:
    # код

for i in range(10):
    # код
\`\`\`

## Циклы while
\`\`\`python
while condition:
    # код
    # не забудьте обновить условие!
\`\`\`

## break и continue
— **break**: немедленно выходит из цикла
— **continue**: переходит к следующей итерации
— **pass**: ничего не делает (заглушка)

## Списковые включения
\`\`\`python
squares = [x**2 for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
\`\`\``
  },
  {
    id: "mr1",
    courseId: "math201",
    title: "Справочник формул интегрирования",
    description: "Полный справочник формул, методов и тождеств для интегрирования.",
    type: "pdf",
    url: "#",
    fileSize: "312 КБ",
    author: "доц. Морозов Михаил Сергеевич",
    uploadedAt: "2026-01-12",
    content: `# Справочник формул интегрирования

## Основные интегралы
— ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ -1
— ∫ 1/x dx = ln|x| + C
— ∫ eˣ dx = eˣ + C
— ∫ sin(x) dx = -cos(x) + C
— ∫ cos(x) dx = sin(x) + C

## Интегрирование по частям
∫ u dv = uv - ∫ v du

**Правило LIATE** (выбор u в порядке приоритета):
1. Логарифмические функции
2. Обратные тригонометрические функции
3. Алгебраические функции
4. Тригонометрические функции
5. Экспоненциальные функции

## Тригонометрические тождества
— sin²(x) + cos²(x) = 1
— sin²(x) = (1 - cos(2x))/2
— cos²(x) = (1 + cos(2x))/2`
  }
];

export const quizzes: Quiz[] = [
  {
    id: "q1",
    courseId: "cs101",
    title: "Тест по типам данных",
    description: "Проверьте знания типов данных Python, преобразования типов и базовых операций.",
    timeLimit: 20,
    maxAttempts: 3,
    questions: [
      {
        id: "q1_1",
        type: "single",
        question: "Какой из следующих типов НЕ является примитивным типом данных в Python?",
        options: ["int", "str", "array", "float"],
        correctAnswer: "array",
        points: 10
      },
      {
        id: "q1_2",
        type: "multiple",
        question: "Какие из следующих значений являются допустимыми логическими значениями Python? (Выберите все подходящие)",
        options: ["True", "False", "true", "false", "1", "0"],
        correctAnswer: ["True", "False"],
        points: 10
      },
      {
        id: "q1_3",
        type: "matching",
        question: "Сопоставьте каждый тип данных с примером значения:",
        pairs: [
          { left: "int", right: "42" },
          { left: "float", right: "3.14" },
          { left: "str", right: '"Привет"' },
          { left: "bool", right: "True" }
        ],
        points: 20
      },
      {
        id: "q1_4",
        type: "fill",
        question: "Дополните код для преобразования строки '42' в целое число:",
        blanks: [
          { sentence: "num = ___(\"42\")", answer: "int" }
        ],
        points: 10
      },
      {
        id: "q1_5",
        type: "text",
        question: "Объясните разницу между изменяемыми и неизменяемыми типами данных в Python и приведите по одному примеру каждого.",
        points: 20
      }
    ]
  },
  {
    id: "q2",
    courseId: "cs101",
    title: "Тест по управляющим конструкциям",
    description: "Проверьте понимание управления потоком в Python: условные операторы, циклы и итерации.",
    timeLimit: 25,
    maxAttempts: 2,
    questions: [
      {
        id: "q2_1",
        type: "single",
        question: "Что вернёт `range(2, 10, 3)`?",
        options: ["[2, 5, 8]", "[2, 4, 6, 8, 10]", "[3, 6, 9]", "[2, 3, 4, 5, 6, 7, 8, 9]"],
        correctAnswer: "[2, 5, 8]",
        points: 10
      },
      {
        id: "q2_2",
        type: "multiple",
        question: "Какие операторы могут использоваться для досрочного выхода из цикла? (Выберите все подходящие)",
        options: ["break", "continue", "pass", "return", "exit"],
        correctAnswer: ["break", "return"],
        points: 15
      },
      {
        id: "q2_3",
        type: "fill",
        question: "Дополните условие цикла while для вывода чисел от 1 до 10:",
        blanks: [
          { sentence: "i = 1\nwhile i ___ 10:\n    print(i)\n    i += 1", answer: "<=" }
        ],
        points: 10
      },
      {
        id: "q2_4",
        type: "text",
        question: "Напишите цикл for на Python, вычисляющий сумму всех чётных чисел от 1 до 100.",
        points: 25
      }
    ]
  },
  {
    id: "mq1",
    courseId: "math201",
    title: "Тест по интегрированию",
    description: "Проверьте умение применять методы интегрирования, включая замену переменной и интегрирование по частям.",
    timeLimit: 30,
    maxAttempts: 2,
    questions: [
      {
        id: "mq1_1",
        type: "single",
        question: "Чему равен ∫ 2x dx?",
        options: ["x² + C", "2 + C", "x + C", "2x² + C"],
        correctAnswer: "x² + C",
        points: 10
      },
      {
        id: "mq1_2",
        type: "matching",
        question: "Сопоставьте каждый интеграл с его результатом:",
        pairs: [
          { left: "∫ cos(x) dx", right: "sin(x) + C" },
          { left: "∫ sin(x) dx", right: "-cos(x) + C" },
          { left: "∫ eˣ dx", right: "eˣ + C" },
          { left: "∫ 1/x dx", right: "ln|x| + C" }
        ],
        points: 20
      },
      {
        id: "mq1_3",
        type: "fill",
        question: "Дополните формулу интегрирования по частям:",
        blanks: [
          { sentence: "∫ u dv = uv - ∫ ___ ___", answer: "v du" }
        ],
        points: 15
      },
      {
        id: "mq1_4",
        type: "text",
        question: "Вычислите ∫ x·eˣ dx методом интегрирования по частям. Покажите все шаги.",
        points: 30
      }
    ]
  }
];

// ─── Данные преподавателей и студентов ────────────────────────────────────────

export interface StudentGradeEntry {
  assignmentId: string;
  assignmentTitle: string;
  courseId: string;
  type: 'assignment' | 'quiz';
  maxPoints: number;
  grade: number | null; // null = ещё не оценено
  submitted: boolean;
  submittedAt?: string;
  feedback?: string;
}

export interface StudentActivity {
  activityId: string;
  title: string;
  type: 'assignment' | 'quiz' | 'video' | 'resource' | 'forum';
  courseId: string;
  completed: boolean;
  completedAt?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  group: string;
  year: string;
  major: string;
  enrolledCourses: string[]; // courseIds
  gpa: number;
  grades: StudentGradeEntry[];
  activities: StudentActivity[];
}

export const studentGroups = ['ИВТ-1', 'ИВТ-2', 'ПМ-1', 'ЛИН-1'];

export const students: Student[] = [
  {
    id: "s001",
    name: "Алексей Соколов",
    email: "alexey.sokolov@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    group: "ИВТ-1",
    year: "2 курс",
    major: "Информатика и вычислительная техника",
    enrolledCourses: ["cs101", "math201"],
    gpa: 4.6,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Задание «Hello World»", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 95, submitted: true, submittedAt: "2026-01-14", feedback: "Отличная работа, чисто и хорошо прокомментировано." },
      { assignmentId: "q1", assignmentTitle: "Тест по типам данных", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 61, submitted: true, submittedAt: "2026-01-22" },
      { assignmentId: "a6", assignmentTitle: "Практика по переменным", courseId: "cs101", type: "assignment", maxPoints: 100, grade: null, submitted: false },
      { assignmentId: "ma1", assignmentTitle: "Практикум № 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 92, submitted: true, submittedAt: "2026-01-19", feedback: "Хорошая работа по интегрированию по частям." },
      { assignmentId: "mq1", assignmentTitle: "Тест по интегрированию", courseId: "math201", type: "quiz", maxPoints: 75, grade: null, submitted: false },
    ],
    activities: [
      { activityId: "v1", title: "Добро пожаловать на ИНФ 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Рабочая программа курса", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Введение в переменные", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-18" },
      { activityId: "v3", title: "Условные операторы и циклы", type: "video", courseId: "cs101", completed: false },
      { activityId: "mv1", title: "Интегрирование по частям", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-15" },
      { activityId: "mv2", title: "Площадь между кривыми", type: "video", courseId: "math201", completed: false },
    ]
  },
  {
    id: "s002",
    name: "Мария Чен",
    email: "maria.chen@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    group: "ИВТ-1",
    year: "2 курс",
    major: "Информатика и вычислительная техника",
    enrolledCourses: ["cs101", "eng150"],
    gpa: 4.9,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Задание «Hello World»", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 100, submitted: true, submittedAt: "2026-01-13", feedback: "Безупречная работа! Отличное использование комментариев." },
      { assignmentId: "q1", assignmentTitle: "Тест по типам данных", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 68, submitted: true, submittedAt: "2026-01-21" },
      { assignmentId: "a6", assignmentTitle: "Практика по переменным", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 97, submitted: true, submittedAt: "2026-01-24", feedback: "Выдающаяся работа." },
    ],
    activities: [
      { activityId: "v1", title: "Добро пожаловать на ИНФ 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Рабочая программа курса", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Введение в переменные", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-17" },
      { activityId: "v3", title: "Условные операторы и циклы", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-28" },
      { activityId: "r2", title: "Шпаргалка по управляющим конструкциям", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-28" },
    ]
  },
  {
    id: "s003",
    name: "Давид Пак",
    email: "david.pak@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    group: "ИВТ-2",
    year: "1 курс",
    major: "Информатика и вычислительная техника",
    enrolledCourses: ["cs101"],
    gpa: 3.6,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Задание «Hello World»", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 72, submitted: true, submittedAt: "2026-01-16", feedback: "Поздняя сдача. Логика верная, но нужно лучше комментировать." },
      { assignmentId: "q1", assignmentTitle: "Тест по типам данных", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 45, submitted: true, submittedAt: "2026-01-23" },
      { assignmentId: "a6", assignmentTitle: "Практика по переменным", courseId: "cs101", type: "assignment", maxPoints: 100, grade: null, submitted: false },
    ],
    activities: [
      { activityId: "v1", title: "Добро пожаловать на ИНФ 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-11" },
      { activityId: "r1", title: "Рабочая программа курса", type: "resource", courseId: "cs101", completed: false },
      { activityId: "v2", title: "Введение в переменные", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-20" },
      { activityId: "v3", title: "Условные операторы и циклы", type: "video", courseId: "cs101", completed: false },
    ]
  },
  {
    id: "s004",
    name: "Софья Виноградова",
    email: "sofya.vinogradova@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    group: "ИВТ-2",
    year: "2 курс",
    major: "Информатика и вычислительная техника",
    enrolledCourses: ["cs101", "math201"],
    gpa: 4.3,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Задание «Hello World»", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 88, submitted: true, submittedAt: "2026-01-15" },
      { assignmentId: "q1", assignmentTitle: "Тест по типам данных", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 58, submitted: true, submittedAt: "2026-01-22" },
      { assignmentId: "a6", assignmentTitle: "Практика по переменным", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 82, submitted: true, submittedAt: "2026-01-25" },
      { assignmentId: "ma1", assignmentTitle: "Практикум № 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 85, submitted: true, submittedAt: "2026-01-20" },
    ],
    activities: [
      { activityId: "v1", title: "Добро пожаловать на ИНФ 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Рабочая программа курса", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Введение в переменные", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-18" },
      { activityId: "v3", title: "Условные операторы и циклы", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-29" },
      { activityId: "mv1", title: "Интегрирование по частям", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-16" },
    ]
  },
  {
    id: "s005",
    name: "Яков Тарасов",
    email: "yakov.tarasov@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    group: "ПМ-1",
    year: "3 курс",
    major: "Прикладная математика",
    enrolledCourses: ["math201"],
    gpa: 4.7,
    grades: [
      { assignmentId: "ma1", assignmentTitle: "Практикум № 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 96, submitted: true, submittedAt: "2026-01-18", feedback: "Отличное понимание методов интегрирования." },
      { assignmentId: "mq1", assignmentTitle: "Тест по интегрированию", courseId: "math201", type: "quiz", maxPoints: 75, grade: 70, submitted: true, submittedAt: "2026-01-27" },
    ],
    activities: [
      { activityId: "mv1", title: "Интегрирование по частям", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-14" },
      { activityId: "mr1", title: "Справочник формул интегрирования", type: "resource", courseId: "math201", completed: true, completedAt: "2026-01-14" },
      { activityId: "mv2", title: "Площадь между кривыми", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-25" },
    ]
  },
  {
    id: "s006",
    name: "Полина Петрова",
    email: "polina.petrova@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    group: "ЛИН-1",
    year: "2 курс",
    major: "Филология",
    enrolledCourses: ["eng150", "cs101"],
    gpa: 4.9,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Задание «Hello World»", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 91, submitted: true, submittedAt: "2026-01-15" },
      { assignmentId: "q1", assignmentTitle: "Тест по типам данных", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 63, submitted: true, submittedAt: "2026-01-22" },
    ],
    activities: [
      { activityId: "v1", title: "Добро пожаловать на ИНФ 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Рабочая программа курса", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-11" },
      { activityId: "v2", title: "Введение в переменные", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-19" },
    ]
  },
  {
    id: "s007",
    name: "Леонид Орлов",
    email: "leonid.orlov@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    group: "ИВТ-1",
    year: "1 курс",
    major: "Информатика и вычислительная техника",
    enrolledCourses: ["cs101"],
    gpa: 3.9,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Задание «Hello World»", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 80, submitted: true, submittedAt: "2026-01-15" },
      { assignmentId: "q1", assignmentTitle: "Тест по типам данных", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 52, submitted: true, submittedAt: "2026-01-22" },
      { assignmentId: "a6", assignmentTitle: "Практика по переменным", courseId: "cs101", type: "assignment", maxPoints: 100, grade: null, submitted: true, submittedAt: "2026-01-26" },
    ],
    activities: [
      { activityId: "v1", title: "Добро пожаловать на ИНФ 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Введение в переменные", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-19" },
      { activityId: "v3", title: "Условные операторы и циклы", type: "video", courseId: "cs101", completed: false },
    ]
  },
  {
    id: "s008",
    name: "Аиша Наумова",
    email: "aisha.naumova@university.ru",
    avatarUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
    group: "ПМ-1",
    year: "3 курс",
    major: "Прикладная математика",
    enrolledCourses: ["math201", "phys101"],
    gpa: 4.4,
    grades: [
      { assignmentId: "ma1", assignmentTitle: "Практикум № 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 88, submitted: true, submittedAt: "2026-01-20" },
      { assignmentId: "mq1", assignmentTitle: "Тест по интегрированию", courseId: "math201", type: "quiz", maxPoints: 75, grade: 62, submitted: true, submittedAt: "2026-01-28" },
    ],
    activities: [
      { activityId: "mv1", title: "Интегрирование по частям", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-15" },
      { activityId: "mr1", title: "Справочник формул интегрирования", type: "resource", courseId: "math201", completed: true, completedAt: "2026-01-16" },
      { activityId: "mv2", title: "Площадь между кривыми", type: "video", courseId: "math201", completed: false },
    ]
  }
];

// ─── Каталог курсов (доступных для записи) ────────────────────────────────────

export interface CatalogCourse {
  id: string;
  name: string;
  code: string;
  description: string;
  instructor: string;
  color: string;
  imageUrl: string;
  credits: number;
  category: string;
  enrolled: number;
  capacity: number;
  schedule: string;
  prerequisites: string[];
  rating: number;
  tags: string[];
  alreadyEnrolled?: boolean;
}

export const catalogCourses: CatalogCourse[] = [
  {
    id: "cs101", name: "Введение в информатику", code: "ИНФ 101",
    description: "Изучите основы программирования и информатики на Python.",
    instructor: "проф. Соколова Анна Викторовна", color: "bg-blue-500",
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    credits: 3, category: "Информатика", enrolled: 156, capacity: 200,
    schedule: "Пн/Ср 10:00–11:40", prerequisites: [], rating: 4.8,
    tags: ["программирование", "python", "начальный"], alreadyEnrolled: true
  },
  {
    id: "math201", name: "Математический анализ II", code: "МАТ 201",
    description: "Углублённый математический анализ: методы интегрирования, ряды и приложения.",
    instructor: "доц. Морозов Михаил Сергеевич", color: "bg-green-500",
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    credits: 4, category: "Математика", enrolled: 92, capacity: 120,
    schedule: "Вт/Чт 12:20–13:50", prerequisites: ["МАТ 101"], rating: 4.5,
    tags: ["матанализ", "интегрирование", "математика"], alreadyEnrolled: true
  },
  {
    id: "eng150", name: "Академическое письмо", code: "АКАД 150",
    description: "Развитие навыков академического письма и научно-исследовательской работы.",
    instructor: "доц. Белова Елена Владимировна", color: "bg-purple-500",
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    credits: 3, category: "Филология", enrolled: 134, capacity: 150,
    schedule: "Пн/Пт 14:00–15:30", prerequisites: [], rating: 4.6,
    tags: ["письмо", "исследования", "гуманитарные науки"], alreadyEnrolled: true
  },
  {
    id: "phys101", name: "Физика I", code: "ФИЗ 101",
    description: "Классическая механика, термодинамика и волновые явления.",
    instructor: "проф. Волков Дмитрий Александрович", color: "bg-orange-500",
    imageUrl: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&q=80",
    credits: 4, category: "Физика", enrolled: 78, capacity: 100,
    schedule: "Пн/Ср/Пт 8:30–10:00", prerequisites: ["МАТ 101"], rating: 4.3,
    tags: ["физика", "механика", "лаборатория"]
  },
  {
    id: "cs201", name: "Структуры данных и алгоритмы", code: "ИНФ 201",
    description: "Углублённое изучение массивов, связных списков, деревьев, графов и сложности алгоритмов.",
    instructor: "проф. Тюрин Алексей Николаевич", color: "bg-blue-600",
    imageUrl: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=800&q=80",
    credits: 4, category: "Информатика", enrolled: 112, capacity: 150,
    schedule: "Вт/Чт 10:00–11:40", prerequisites: ["ИНФ 101"], rating: 4.7,
    tags: ["алгоритмы", "структуры данных", "средний уровень"]
  },
  {
    id: "cs301", name: "Веб-разработка", code: "ВЕБ 301",
    description: "Full-stack веб-разработка на HTML, CSS, JavaScript и React.",
    instructor: "ст. преп. Пархоменко Елизавета", color: "bg-cyan-500",
    imageUrl: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    credits: 3, category: "Информатика", enrolled: 180, capacity: 180,
    schedule: "Ср/Пт 15:40–17:10", prerequisites: ["ИНФ 101"], rating: 4.9,
    tags: ["веб", "javascript", "react", "фронтенд"]
  },
  {
    id: "bio101", name: "Биология I", code: "БИО 101",
    description: "Введение в клеточную биологию, генетику, эволюцию и экологию.",
    instructor: "доц. Ковальская Нина", color: "bg-emerald-500",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80",
    credits: 4, category: "Биология", enrolled: 200, capacity: 250,
    schedule: "Пн/Ср 12:20–13:50", prerequisites: [], rating: 4.4,
    tags: ["биология", "клетки", "генетика", "лаборатория"]
  },
  {
    id: "hist101", name: "Всемирная история I", code: "ИСТ 101",
    description: "Обзор мировых цивилизаций от древности до раннего Нового времени.",
    instructor: "проф. Дюбуа Шарль", color: "bg-amber-600",
    imageUrl: "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=800&q=80",
    credits: 3, category: "История", enrolled: 145, capacity: 200,
    schedule: "Вт/Чт 8:30–10:00", prerequisites: [], rating: 4.2,
    tags: ["история", "цивилизации", "гуманитарные науки"]
  },
  {
    id: "chem101", name: "Общая химия I", code: "ХИМ 101",
    description: "Атомное строение, химическая связь, стехиометрия и термохимия.",
    instructor: "доц. Чжан Вэй", color: "bg-teal-500",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
    credits: 4, category: "Химия", enrolled: 88, capacity: 120,
    schedule: "Пн/Ср/Пт 10:00–11:40", prerequisites: [], rating: 4.1,
    tags: ["химия", "лаборатория", "наука"]
  },
  {
    id: "psyc101", name: "Введение в психологию", code: "ПСИ 101",
    description: "Обзор основных психологических теорий, методов исследования и приложений.",
    instructor: "доц. Гринёва Раиса", color: "bg-pink-500",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    credits: 3, category: "Психология", enrolled: 220, capacity: 300,
    schedule: "Вт/Чт 14:00–15:30", prerequisites: [], rating: 4.7,
    tags: ["психология", "социальные науки", "начальный"]
  },
  {
    id: "math101", name: "Математический анализ I", code: "МАТ 101",
    description: "Пределы, производные и введение в интегрирование.",
    instructor: "доц. Морозов Михаил Сергеевич", color: "bg-lime-600",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    credits: 4, category: "Математика", enrolled: 175, capacity: 200,
    schedule: "Пн/Ср/Пт 14:00–15:30", prerequisites: [], rating: 4.4,
    tags: ["матанализ", "производные", "математика"]
  },
  {
    id: "cs401", name: "Машинное обучение", code: "МО 401",
    description: "Обучение с учителем и без, нейронные сети и практические ML-проекты.",
    instructor: "доц. Танака Юки", color: "bg-violet-600",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    credits: 4, category: "Информатика", enrolled: 95, capacity: 100,
    schedule: "Вт/Чт 15:40–17:10", prerequisites: ["ИНФ 201", "МАТ 201"], rating: 4.9,
    tags: ["ИИ", "машинное обучение", "продвинутый", "python"]
  }
];

export const courseCategories = [...new Set(catalogCourses.map(c => c.category))];

// ─── Сообщения чата ───────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string;
  courseId: string;
  authorId: string;
  authorName: string;
  authorRole: 'student' | 'teacher';
  authorAvatar: string;
  content: string;
  timestamp: string;
  edited?: boolean;
}

export const chatMessages: ChatMessage[] = [
  {
    id: "msg1", courseId: "cs101", authorId: "teacher1",
    authorName: "проф. Соколова Анна Викторовна", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "Добро пожаловать на ИНФ 101! Здесь вы можете задавать вопросы по лекциям, заданиям и всему, что связано с курсом. Я проверяю чат каждый день.",
    timestamp: "2026-01-10T09:00:00"
  },
  {
    id: "msg2", courseId: "cs101", authorId: "s001",
    authorName: "Алексей Соколов", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    content: "Здравствуйте, Анна Викторовна! Быстрый вопрос — для задания «Hello World» нужно ли включать docstring в начале файла?",
    timestamp: "2026-01-10T14:23:00"
  },
  {
    id: "msg3", courseId: "cs101", authorId: "teacher1",
    authorName: "проф. Соколова Анна Викторовна", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "Отличный вопрос, Алексей! Да, пожалуйста, добавьте docstring с вашим именем, номером студенческого билета и кратким описанием программы. Это хорошая практика!",
    timestamp: "2026-01-10T15:00:00"
  },
  {
    id: "msg4", courseId: "cs101", authorId: "s002",
    authorName: "Мария Чен", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    content: "Спасибо за разъяснение! Ещё вопрос: можно ли использовать f-строки для вывода или лучше придерживаться базового print() с конкатенацией строк?",
    timestamp: "2026-01-11T10:15:00"
  },
  {
    id: "msg5", courseId: "cs101", authorId: "teacher1",
    authorName: "проф. Соколова Анна Викторовна", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "F-строки вполне допустимы! Мы подробнее разберём их на 2-й неделе, но если вы уже знаете — используйте на здоровье.",
    timestamp: "2026-01-11T11:30:00"
  },
  {
    id: "msg6", courseId: "cs101", authorId: "s007",
    authorName: "Леонид Орлов", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    content: "У меня SyntaxError в 3-й строке, не могу понять почему. У кого-нибудь ещё есть проблемы с форматом сдачи?",
    timestamp: "2026-01-13T18:45:00"
  },
  {
    id: "msg7", courseId: "cs101", authorId: "s002",
    authorName: "Мария Чен", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    content: "Леонид, может, пропущено двоеточие после определения функции? Это частая причина SyntaxError. Проверьте, нет ли у вас `def main()` без двоеточия.",
    timestamp: "2026-01-13T19:02:00"
  },
  {
    id: "msg8", courseId: "cs101", authorId: "s007",
    authorName: "Леонид Орлов", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    content: "Именно так! Спасибо, Мария 🙏",
    timestamp: "2026-01-13T19:10:00"
  },
  {
    id: "msg9", courseId: "cs101", authorId: "teacher1",
    authorName: "проф. Соколова Анна Викторовна", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "📢 Напоминание: конспект 2-й недели загружен в раздел «Материалы». Пожалуйста, ознакомьтесь с ним до вторника. Мы подробно разберём переменные и типы данных.",
    timestamp: "2026-01-17T08:00:00"
  },
  {
    id: "msg10", courseId: "cs101", authorId: "s006",
    authorName: "Полина Петрова", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    content: "Анна Викторовна, я заметила, что у «Практики по переменным» другой формат, чем у первого задания. Нужно сдавать один .py файл или архив с несколькими файлами?",
    timestamp: "2026-01-18T16:30:00"
  },
  {
    id: "msg11", courseId: "cs101", authorId: "teacher1",
    authorName: "проф. Соколова Анна Викторовна", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "Один .py файл, пожалуйста! Все решения — в одном файле с чётко обозначенными разделами через комментарии. Например:\n\n# Упражнение 1: Объявление переменных\n...\n\n# Упражнение 2: Преобразование типов\n...",
    timestamp: "2026-01-18T17:15:00"
  },
  {
    id: "msg12", courseId: "cs101", authorId: "s001",
    authorName: "Алексей Соколов", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    content: "Всем привет! В библиотеке кампуса есть кружок по Python, встречи по четвергам в 17:00 в ауд. 204. Может быть полезно тем, кто разбирается с заданиями!",
    timestamp: "2026-01-20T12:00:00"
  },
  {
    id: "msg13", courseId: "math201", authorId: "teacher2",
    authorName: "доц. Морозов Михаил Сергеевич", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    content: "Здравствуйте, студенты МАТ 201! Добро пожаловать на «Математический анализ II». Этот чат — для вопросов по курсу, подсказок и объявлений. Консультации: пн/ср 14:00–16:00, корпус Б, ауд. 312.",
    timestamp: "2026-01-10T08:30:00"
  },
  {
    id: "msg14", courseId: "math201", authorId: "s005",
    authorName: "Яков Тарасов", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    content: "Михаил Сергеевич, по интегрированию по частям — при выборе u и dv правило LIATE всегда лучшая стратегия или бывают исключения?",
    timestamp: "2026-01-15T20:11:00"
  },
  {
    id: "msg15", courseId: "math201", authorId: "teacher2",
    authorName: "доц. Морозов Михаил Сергеевич", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    content: "Отличный вопрос, Яков! LIATE — это ориентир, а не жёсткое правило. Иногда «неправильный» по LIATE выбор на самом деле упрощает интеграл. Всегда старайтесь выбирать u так, чтобы du был проще, а dv — чтобы v легко вычислялся. Практика — путь к мастерству!",
    timestamp: "2026-01-15T21:00:00"
  }
];

// ─── Мои файлы ────────────────────────────────────────────────────────────────

export interface UserFile {
  id: string;
  name: string;
  type: 'pdf' | 'code' | 'document' | 'image' | 'archive';
  size: string;
  courseId?: string;
  uploadedAt: string;
  url: string;
}

export const userFiles: UserFile[] = [
  { id: "f1", name: "hello_world.py", type: "code", size: "1,2 КБ", courseId: "cs101", uploadedAt: "2026-01-14", url: "#" },
  { id: "f2", name: "variables_practice.py", type: "code", size: "3,8 КБ", courseId: "cs101", uploadedAt: "2026-01-26", url: "#" },
  { id: "f3", name: "ИНФ101_конспект_неделя1.pdf", type: "pdf", size: "512 КБ", courseId: "cs101", uploadedAt: "2026-01-12", url: "#" },
  { id: "f4", name: "ИНФ101_конспект_неделя2.pdf", type: "pdf", size: "748 КБ", courseId: "cs101", uploadedAt: "2026-01-19", url: "#" },
  { id: "f5", name: "практика_интегрирование.pdf", type: "pdf", size: "1,1 МБ", courseId: "math201", uploadedAt: "2026-01-17", url: "#" },
  { id: "f6", name: "МАТ201_задачи.docx", type: "document", size: "234 КБ", courseId: "math201", uploadedAt: "2026-01-19", url: "#" },
  { id: "f7", name: "скан_студенческого.pdf", type: "pdf", size: "320 КБ", uploadedAt: "2026-01-08", url: "#" },
  { id: "f8", name: "расписание_весна2026.pdf", type: "pdf", size: "180 КБ", uploadedAt: "2026-01-09", url: "#" },
  { id: "f9", name: "ссылки_для_исследования.docx", type: "document", size: "88 КБ", uploadedAt: "2026-01-22", url: "#" },
];

// ─── Объявления ───────────────────────────────────────────────────────────────

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  content: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  category: 'academic' | 'event' | 'admin' | 'alert' | 'sports';
  imageUrl?: string;
  publishedAt: string;
  pinned?: boolean;
  tags: string[];
}

export const announcements: Announcement[] = [
  {
    id: "ann1",
    title: "Открыта регистрация на весенний семестр 2026 года с 20 января",
    summary: "Приоритетная регистрация для старшекурсников начинается 20 января. Все студенты могут записаться с 24 января.",
    content: `Регистрация на весенний семестр 2026 года открыта для старшекурсников. Студенты 1–2 курсов могут начинать запись с 24 января.

**Важные даты:**
— 20 января: приоритетная регистрация (3–4 курсы)
— 24 января: общая регистрация
— 10 февраля: последний день добавления/удаления дисциплин без штрафа
— 1 марта: последний день отчисления с оценкой «неудовлетворительно»

Для регистрации войдите в личный кабинет студента и перейдите в раздел «Запись на курсы». Перед регистрацией обязательно проконсультируйтесь с куратором, если у вас есть вопросы по учебному плану.

По техническим вопросам обращайтесь в учебный отдел: uchebny@university.ru или ауд. 101, административный корпус.`,
    author: "Учебный отдел",
    authorRole: "Администрация",
    authorAvatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    category: "academic",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    publishedAt: "2026-01-15T09:00:00",
    pinned: true,
    tags: ["регистрация", "учёба", "важно"]
  },
  {
    id: "ann2",
    title: "Библиотека продлевает часы работы на время сессии",
    summary: "Главная библиотека будет открыта круглосуточно с 28 января по 5 февраля в поддержку студентов во время экзаменов.",
    content: `Университетская библиотека продлевает часы работы на время зимней сессии, чтобы помочь студентам с подготовкой и исследованиями.

**Продлённые часы:**
— 28 января – 5 февраля: круглосуточно, 7 дней в неделю
— Компьютерные классы также будут доступны круглосуточно
— Зоны тишины и переговорные комнаты останутся доступными
— Библиотекари будут на дежурстве до полуночи каждый день

Дополнительные ресурсы:
— Программа выдачи ноутбуков (в порядке очереди)
— Продлённые сроки возврата — без штрафов в период сессии
— Виртуальная справочная служба через чат для вопросов после закрытия

Не забудьте студенческий билет для доступа в нерабочие часы.`,
    author: "Университетская библиотека",
    authorRole: "Студенческие сервисы",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: "academic",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    publishedAt: "2026-01-18T10:00:00",
    pinned: true,
    tags: ["библиотека", "сессия", "учёба"]
  },
  {
    id: "ann3",
    title: "Ежегодная научная выставка — приём заявок",
    summary: "Подайте заявку на участие в научной выставке 2026 года до 15 февраля. Денежные призы до 50 000 ₽.",
    content: `Факультет естественных наук объявляет о проведении ежегодной научной выставки 2026 года! Студенты всех направлений приглашаются к участию.

**Призы:**
— 1 место: 50 000 ₽ + возможность публикации в университетском журнале
— 2 место: 30 000 ₽
— 3 место: 15 000 ₽
— Специальные номинации (Технологические инновации, Экология): по 10 000 ₽

**Как подать заявку:**
Отправьте тезисы проекта (500 слов) через личный кабинет студента до 15 февраля. Тезисы должны включать исследовательский вопрос, методологию и ожидаемые результаты.

Финалисты будут уведомлены до 22 февраля. Выставка состоится 14–15 марта в атриуме корпуса естественных наук.

Доступны научные руководители — пишите на science.fair@university.ru для подбора наставника по вашей области.`,
    author: "Факультет естественных наук",
    authorRole: "Учебное подразделение",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    category: "event",
    imageUrl: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&q=80",
    publishedAt: "2026-01-19T11:30:00",
    tags: ["наука", "конкурс", "исследования", "приз"]
  },
  {
    id: "ann4",
    title: "Техническое обслуживание: лифт в корпусе А не работает",
    summary: "Лифт в корпусе А будет отключён 22–24 января. Используйте лестницу корпуса Б для доступа на верхние этажи.",
    content: `Обратите внимание: главный лифт в корпусе А будет проходить плановое техническое обслуживание с 22 по 24 января 2026 года.

В этот период:
— Лифт будет полностью отключён
— Используйте лестницу в восточной части корпуса А
— Для студентов, нуждающихся в доступной среде, будет организован временный проход через соединительный коридор корпуса Б (2-й этаж)

Если вам нужна помощь или у вас есть вопросы по доступности, обращайтесь в хозяйственный отдел: facilities@university.ru или по тел. доб. 4400.

Приносим извинения за неудобства. Работы будут завершены к 17:00 24 января.`,
    author: "Хозяйственный отдел",
    authorRole: "Эксплуатация кампуса",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    category: "admin",
    publishedAt: "2026-01-20T07:00:00",
    tags: ["обслуживание", "корпус", "доступность"]
  },
  {
    id: "ann5",
    title: "Весенняя ярмарка вакансий 2026 — более 50 компаний",
    summary: "Весенняя ярмарка вакансий пройдёт 12 февраля в спортивном комплексе. Возьмите несколько копий резюме и оденьтесь официально.",
    content: `Центр карьеры университета с гордостью проводит весеннюю ярмарку вакансий 2026 года 12 февраля с 10:00 до 16:00 в спортивном комплексе.

**Среди участников:**
— IT: Яндекс, Сбер, VK, Тинькофф, Ozon, Wildberries
— Финансы: ВТБ, Газпромбанк, Deloitte
— Промышленность: Ростех, Росатом, Объединённая авиастроительная корпорация
— И ещё более 30 компаний из разных отраслей!

**Советы по подготовке:**
— Загрузите резюме в личный кабинет до 10 февраля для предварительного просмотра компаниями
— Изучите как минимум 5 компаний, к которым хотите подойти
— Подготовьте самопрезентацию на 60 секунд
— Оденьтесь в деловой или деловой casual стиль
— Возьмите 20+ копий резюме

Бесплатные консультации по резюме доступны в Центре карьеры (ауд. 205, студенческий центр) с 27 января по 9 февраля.`,
    author: "Центр карьеры",
    authorRole: "Студенческие сервисы",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    category: "event",
    imageUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    publishedAt: "2026-01-21T09:00:00",
    tags: ["карьера", "работа", "нетворкинг", "рекрутинг"]
  },
  {
    id: "ann6",
    title: "⚠️ Фишинговая атака: мошеннические письма о «стипендии»",
    summary: "По студентам рассылаются фишинговые письма с предложением «стипендии 50 000 ₽». Не переходите по ссылкам и не сообщайте личные данные.",
    content: `Служба информационной безопасности получила сообщения о фишинговых письмах, рассылаемых студентам от имени «Университетского стипендиального фонда» с предложением выплаты 50 000 ₽.

**Это письмо НЕ от университета. Нельзя:**
— Переходить по ссылкам в письме
— Сообщать номер студенческого билета, пароль или финансовую информацию
— Отвечать отправителю

Тема мошеннического письма: «Поздравляем! Вы отобраны для получения стипендии «Отличник» в размере 50 000 ₽».

Если вы получили такое письмо:
1. Не взаимодействуйте с ним
2. Сообщите на security@university.ru
3. Удалите его из почты

Если вы случайно перешли по ссылке или сообщили данные, немедленно свяжитесь со службой поддержки по тел. доб. 5000.

Университет никогда не запрашивает пароли или финансовую информацию по электронной почте.`,
    author: "Служба информационной безопасности",
    authorRole: "Администрация",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    category: "alert",
    publishedAt: "2026-01-22T14:00:00",
    pinned: true,
    tags: ["безопасность", "фишинг", "тревога", "срочно"]
  },
  {
    id: "ann7",
    title: "Баскетбольная команда вышла в финал регионального турнира!",
    summary: "Мужская баскетбольная команда обыграла Государственный университет со счётом 78:65 и вышла в финал регионального турнира 2 февраля.",
    content: `В захватывающем гостевом матче мужская баскетбольная команда «Университетские орлы» обыграла Государственный университет со счётом 78:65 и вышла в финал регионального турнира!

Команда сейчас имеет результат 18–3 в сезоне — лучший за десятилетие.

**Финал регионального турнира:**
— Дата: 2 февраля 2026 года
— Время: 19:00
— Место: Региональная спортивная арена, центр города

**Трансляция на кампусе:**
Студенческий центр организует бесплатный просмотр для всех студентов в главном зале. Двери открываются в 18:30. Бесплатный попкорн и напитки!

Поддержим наших орлов! Студенты, желающие посетить матч лично, могут приобрести билеты со скидкой (200 ₽ по студенческому) в спортивном отделе до 30 января.

Вперёд, орлы! 🦅`,
    author: "Спортивный отдел",
    authorRole: "Студенческие мероприятия",
    authorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
    category: "sports",
    imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80",
    publishedAt: "2026-01-23T08:00:00",
    tags: ["спорт", "баскетбол", "финал"]
  },
  {
    id: "ann8",
    title: "Новые ресурсы психологической поддержки — расширенные часы консультирования",
    summary: "Центр психологической помощи расширяет приём: консультации в день обращения и вечерние слоты. Бесплатно и конфиденциально для всех студентов.",
    content: `Центр психологической помощи университета расширяет услуги для весеннего семестра 2026 года. Все услуги остаются бесплатными и конфиденциальными для студентов.

**Новые услуги:**
— Консультации в день обращения (звоните до 9:00)
— Вечерние слоты до 20:00 (пн/ср/чт)
— Групповая терапия при тревоге, депрессии и учебном стрессе
— Виртуальные консультации через личный кабинет студента

**Как записаться:**
— Онлайн: counseling.university.ru
— Телефон: доб. 6200
— Лично: корпус студенческого здоровья, ауд. 110, пн–пт 9:00–17:00

**Круглосуточная кризисная поддержка:**
Всероссийский детский телефон доверия: 8-800-2000-122
Экстренная психологическая помощь МЧС: +7 (495) 989-50-50
Университетская экстренная линия: доб. 6911

Ваше психическое здоровье важно. Не стесняйтесь обращаться — разговор с психологом это признак силы.`,
    author: "Центр психологической помощи",
    authorRole: "Студенческие медицинские сервисы",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    category: "admin",
    publishedAt: "2026-01-24T10:00:00",
    tags: ["психологическое здоровье", "благополучие", "консультирование"]
  }
];

// ─── Расписание ───────────────────────────────────────────────────────────────

export const lessonSlots = [
  { slot: 1, start: "8:30", end: "10:00" },
  { slot: 2, start: "10:00", end: "11:40" },
  { slot: 3, start: "12:20", end: "13:50" },
  { slot: 4, start: "14:00", end: "15:30" },
  { slot: 5, start: "15:40", end: "17:10" },
  { slot: 6, start: "17:20", end: "18:50" },
  { slot: 7, start: "19:00", end: "20:30" },
  { slot: 8, start: "20:40", end: "22:10" },
];

export const weekDays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];

export interface ScheduleEntry {
  id: string;
  group: string;
  dayOfWeek: number; // 1=Пн … 6=Сб
  slot: number; // 1–8
  courseCode: string;
  courseName: string;
  teacherName: string;
  auditory: string;
  type: 'lecture' | 'seminar' | 'lab' | 'practice';
}

export const scheduleEntries: ScheduleEntry[] = [
  // ИВТ-1
  { id: "sch1",  group: "ИВТ-1", dayOfWeek: 1, slot: 2, courseCode: "ИНФ 101", courseName: "Введение в информатику",   teacherName: "проф. Соколова Анна Викторовна",   auditory: "А-204", type: "lecture" },
  { id: "sch2",  group: "ИВТ-1", dayOfWeek: 1, slot: 4, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-112", type: "lecture" },
  { id: "sch3",  group: "ИВТ-1", dayOfWeek: 2, slot: 1, courseCode: "АКАД 150", courseName: "Академическое письмо",    teacherName: "доц. Белова Елена Владимировна",  auditory: "В-305", type: "seminar" },
  { id: "sch4",  group: "ИВТ-1", dayOfWeek: 2, slot: 3, courseCode: "ИНФ 101", courseName: "Введение в информатику",   teacherName: "проф. Соколова Анна Викторовна",   auditory: "ЛАБ-2", type: "lab" },
  { id: "sch5",  group: "ИВТ-1", dayOfWeek: 3, slot: 2, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-112", type: "practice" },
  { id: "sch6",  group: "ИВТ-1", dayOfWeek: 3, slot: 5, courseCode: "АКАД 150", courseName: "Академическое письмо",    teacherName: "доц. Белова Елена Владимировна",  auditory: "В-301", type: "lecture" },
  { id: "sch7",  group: "ИВТ-1", dayOfWeek: 4, slot: 1, courseCode: "ИНФ 101", courseName: "Введение в информатику",   teacherName: "проф. Соколова Анна Викторовна",   auditory: "А-204", type: "lecture" },
  { id: "sch8",  group: "ИВТ-1", dayOfWeek: 4, slot: 4, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "Д-101", type: "lecture" },
  { id: "sch9",  group: "ИВТ-1", dayOfWeek: 5, slot: 3, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-210", type: "seminar" },
  { id: "sch10", group: "ИВТ-1", dayOfWeek: 5, slot: 5, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "ЛАБ-1", type: "lab" },
  // ИВТ-2
  { id: "sch11", group: "ИВТ-2", dayOfWeek: 1, slot: 1, courseCode: "ИНФ 101", courseName: "Введение в информатику",   teacherName: "проф. Соколова Анна Викторовна",   auditory: "А-205", type: "lecture" },
  { id: "sch12", group: "ИВТ-2", dayOfWeek: 1, slot: 3, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-113", type: "lecture" },
  { id: "sch13", group: "ИВТ-2", dayOfWeek: 2, slot: 2, courseCode: "ИНФ 101", courseName: "Введение в информатику",   teacherName: "проф. Соколова Анна Викторовна",   auditory: "ЛАБ-3", type: "lab" },
  { id: "sch14", group: "ИВТ-2", dayOfWeek: 2, slot: 4, courseCode: "АКАД 150", courseName: "Академическое письмо",    teacherName: "доц. Белова Елена Владимировна",  auditory: "В-302", type: "seminar" },
  { id: "sch15", group: "ИВТ-2", dayOfWeek: 3, slot: 1, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-113", type: "practice" },
  { id: "sch16", group: "ИВТ-2", dayOfWeek: 4, slot: 2, courseCode: "ИНФ 101", courseName: "Введение в информатику",   teacherName: "проф. Соколова Анна Викторовна",   auditory: "А-205", type: "lecture" },
  { id: "sch17", group: "ИВТ-2", dayOfWeek: 4, slot: 5, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "Д-102", type: "lecture" },
  { id: "sch18", group: "ИВТ-2", dayOfWeek: 5, slot: 2, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-210", type: "seminar" },
  { id: "sch19", group: "ИВТ-2", dayOfWeek: 5, slot: 4, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "ЛАБ-1", type: "lab" },
  { id: "sch20", group: "ИВТ-2", dayOfWeek: 6, slot: 2, courseCode: "АКАД 150", courseName: "Академическое письмо",    teacherName: "доц. Белова Елена Владимировна",  auditory: "В-305", type: "lecture" },
  // ПМ-1
  { id: "sch21", group: "ПМ-1", dayOfWeek: 1, slot: 2, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-201", type: "lecture" },
  { id: "sch22", group: "ПМ-1", dayOfWeek: 1, slot: 4, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "Д-103", type: "lecture" },
  { id: "sch23", group: "ПМ-1", dayOfWeek: 2, slot: 3, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-201", type: "practice" },
  { id: "sch24", group: "ПМ-1", dayOfWeek: 3, slot: 1, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "ЛАБ-4", type: "lab" },
  { id: "sch25", group: "ПМ-1", dayOfWeek: 3, slot: 3, courseCode: "МАТ 201", courseName: "Математический анализ II", teacherName: "доц. Морозов Михаил Сергеевич",   auditory: "Б-202", type: "seminar" },
  { id: "sch26", group: "ПМ-1", dayOfWeek: 4, slot: 4, courseCode: "ХИМ 101", courseName: "Общая химия I",            teacherName: "доц. Чжан Вэй",                   auditory: "ХИМ-1", type: "lecture" },
  { id: "sch27", group: "ПМ-1", dayOfWeek: 5, slot: 2, courseCode: "ХИМ 101", courseName: "Общая химия I",            teacherName: "доц. Чжан Вэй",                   auditory: "ХИМ-ЛАБ", type: "lab" },
  { id: "sch28", group: "ПМ-1", dayOfWeek: 5, slot: 5, courseCode: "ФИЗ 101", courseName: "Физика I",                 teacherName: "проф. Волков Дмитрий Александрович", auditory: "Д-103", type: "practice" },
  // ЛИН-1
  { id: "sch31", group: "ЛИН-1", dayOfWeek: 1, slot: 3, courseCode: "АКАД 150", courseName: "Академическое письмо",   teacherName: "доц. Белова Елена Владимировна",  auditory: "В-401", type: "lecture" },
  { id: "sch32", group: "ЛИН-1", dayOfWeek: 2, slot: 1, courseCode: "ИСТ 101", courseName: "Всемирная история I",     teacherName: "проф. Дюбуа Шарль",               auditory: "Е-201", type: "lecture" },
  { id: "sch33", group: "ЛИН-1", dayOfWeek: 2, slot: 4, courseCode: "ИНФ 101", courseName: "Введение в информатику",  teacherName: "проф. Соколова Анна Викторовна",   auditory: "ЛАБ-5", type: "lab" },
  { id: "sch34", group: "ЛИН-1", dayOfWeek: 3, slot: 2, courseCode: "АКАД 150", courseName: "Академическое письмо",   teacherName: "доц. Белова Елена Владимировна",  auditory: "В-401", type: "seminar" },
  { id: "sch35", group: "ЛИН-1", dayOfWeek: 3, slot: 5, courseCode: "ИСТ 101", courseName: "Всемирная история I",     teacherName: "проф. Дюбуа Шарль",               auditory: "Е-202", type: "seminar" },
  { id: "sch36", group: "ЛИН-1", dayOfWeek: 4, slot: 1, courseCode: "ИНФ 101", courseName: "Введение в информатику",  teacherName: "проф. Соколова Анна Викторовна",   auditory: "А-204", type: "lecture" },
  { id: "sch37", group: "ЛИН-1", dayOfWeek: 5, slot: 3, courseCode: "АКАД 150", courseName: "Академическое письмо",   teacherName: "доц. Белова Елена Владимировна",  auditory: "В-402", type: "practice" },
  { id: "sch38", group: "ЛИН-1", dayOfWeek: 5, slot: 5, courseCode: "ИСТ 101", courseName: "Всемирная история I",     teacherName: "проф. Дюбуа Шарль",               auditory: "Е-201", type: "lecture" },
];

export const teacherNames = [
  "проф. Соколова Анна Викторовна",
  "доц. Морозов Михаил Сергеевич",
  "доц. Белова Елена Владимировна",
  "проф. Волков Дмитрий Александрович",
  "доц. Чжан Вэй",
  "проф. Дюбуа Шарль",
];