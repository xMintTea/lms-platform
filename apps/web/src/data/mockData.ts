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
  timeLimit: number; // minutes
  maxAttempts: number;
  questions: QuizQuestion[];
}

export const courses: Course[] = [
  {
    id: "cs101",
    name: "Introduction to Computer Science",
    code: "CS 101",
    description: "Learn the fundamentals of programming and computer science",
    instructor: "Dr. Sarah Johnson",
    progress: 65,
    color: "bg-blue-500",
    enrolled: 156,
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80"
  },
  {
    id: "math201",
    name: "Calculus II",
    code: "MATH 201",
    description: "Advanced calculus including integration techniques and series",
    instructor: "Prof. Michael Chen",
    progress: 45,
    color: "bg-green-500",
    enrolled: 92,
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80"
  },
  {
    id: "eng150",
    name: "Academic Writing",
    code: "ENG 150",
    description: "Develop your academic writing and research skills",
    instructor: "Dr. Emily Brown",
    progress: 80,
    color: "bg-purple-500",
    enrolled: 134,
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80"
  },
  {
    id: "phys101",
    name: "Physics I",
    code: "PHYS 101",
    description: "Classical mechanics and thermodynamics",
    instructor: "Dr. James Wilson",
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
      title: "Week 1: Introduction to Programming",
      activities: [
        { id: "v1", type: "video", title: "Welcome to CS 101", completed: true },
        { id: "r1", type: "resource", title: "Course Syllabus", completed: true },
        { id: "a3", type: "assignment", title: "Hello World Assignment", dueDate: "2026-01-15", completed: true, grade: 95 }
      ]
    },
    {
      id: "mod2",
      title: "Week 2: Variables and Data Types",
      activities: [
        { id: "v2", type: "video", title: "Introduction to Variables", completed: true },
        { id: "q1", type: "quiz", title: "Data Types Quiz", dueDate: "2026-01-22", completed: true, grade: 88 },
        { id: "a6", type: "assignment", title: "Variables Practice", dueDate: "2026-01-25", completed: false }
      ]
    },
    {
      id: "mod3",
      title: "Week 3: Control Structures",
      activities: [
        { id: "v3", type: "video", title: "If Statements and Loops", completed: false },
        { id: "r2", type: "resource", title: "Control Flow Cheat Sheet", completed: false },
        { id: "q2", type: "quiz", title: "Control Structures Quiz", dueDate: "2026-02-05", completed: false },
        { id: "a9", type: "assignment", title: "Control Flow Assignment", dueDate: "2026-02-01", completed: false }
      ]
    }
  ],
  math201: [
    {
      id: "mod1",
      title: "Unit 1: Integration Techniques",
      activities: [
        { id: "mv1", type: "video", title: "Integration by Parts", completed: true },
        { id: "mr1", type: "resource", title: "Integration Formulas Reference", completed: true },
        { id: "ma1", type: "assignment", title: "Practice Problems Set 1", dueDate: "2026-01-20", completed: true, grade: 92 }
      ]
    },
    {
      id: "mod2",
      title: "Unit 2: Applications of Integration",
      activities: [
        { id: "mv2", type: "video", title: "Area Between Curves", completed: false },
        { id: "mq1", type: "quiz", title: "Integration Quiz", dueDate: "2026-01-28", completed: false }
      ]
    }
  ]
};

export const assignments: Assignment[] = [
  {
    id: "a3",
    courseId: "cs101",
    title: "Hello World Assignment",
    description: "Create your first program that prints 'Hello World' to the console. Submit your code as a .py file.",
    dueDate: "2026-01-15",
    maxPoints: 100,
    submitted: true,
    grade: 95,
    feedback: "Great work! Your code is clean and well-commented."
  },
  {
    id: "a6",
    courseId: "cs101",
    title: "Variables Practice",
    description: "Complete the following exercises:\n1. Create variables of different data types\n2. Perform type conversions\n3. Practice string manipulation\n\nSubmit your code with comments explaining each step.",
    dueDate: "2026-01-25",
    maxPoints: 100,
    submitted: false
  },
  {
    id: "a9",
    courseId: "cs101",
    title: "Control Flow Assignment",
    description: "Write a program that uses if statements, loops, and functions to solve the following problems...",
    dueDate: "2026-02-01",
    maxPoints: 150,
    submitted: false
  }
];

export const grades: Grade[] = [
  {
    courseId: "cs101",
    courseName: "Introduction to Computer Science",
    assignments: [
      { name: "Hello World Assignment", grade: 95, maxPoints: 100, weight: 10 },
      { name: "Data Types Quiz", grade: 88, maxPoints: 100, weight: 15 },
      { name: "Midterm Exam", grade: 85, maxPoints: 100, weight: 25 }
    ],
    finalGrade: 87.5
  },
  {
    courseId: "math201",
    courseName: "Calculus II",
    assignments: [
      { name: "Practice Problems Set 1", grade: 92, maxPoints: 100, weight: 20 },
      { name: "Integration Quiz", grade: 78, maxPoints: 100, weight: 15 }
    ],
    finalGrade: 86.2
  },
  {
    courseId: "eng150",
    courseName: "Academic Writing",
    assignments: [
      { name: "Essay 1: Argumentative Writing", grade: 88, maxPoints: 100, weight: 30 },
      { name: "Research Paper Draft", grade: 92, maxPoints: 100, weight: 20 },
      { name: "Peer Review Assignment", grade: 95, maxPoints: 100, weight: 10 }
    ],
    finalGrade: 90.5
  }
];

export const userProfile = {
  name: "Alex Student",
  email: "alex.student@university.edu",
  studentId: "S12345678",
  major: "Computer Science",
  year: "Sophomore",
  gpa: 3.65,
  avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80"
};

export const videos: VideoContent[] = [
  {
    id: "v1",
    courseId: "cs101",
    title: "Welcome to CS 101",
    description: "An introduction to the course, covering what you will learn, how the course is structured, and tips for success in computer science.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    duration: "12:34",
    transcript: `Welcome to Introduction to Computer Science! I'm Dr. Sarah Johnson, and I'll be your instructor for this course.

Over the next 16 weeks, we'll explore the fundamentals of programming, algorithms, data structures, and computational thinking. By the end of this course, you'll have the skills to write your own programs and solve real-world problems using code.

Let's start by talking about what computer science actually is. Computer science is not just about computers — it's about problem-solving. We use computers as tools to solve complex problems efficiently.

This week, we'll cover:
- Setting up your development environment
- Writing your first Python program
- Understanding basic input and output

Remember, the key to learning programming is practice. Don't be afraid to make mistakes — every error is a learning opportunity!`
  },
  {
    id: "v2",
    courseId: "cs101",
    title: "Introduction to Variables",
    description: "Learn about variables, data types, and how to store and manipulate information in Python programs.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    duration: "18:45",
    transcript: `In this video, we'll dive into one of the most fundamental concepts in programming: variables.

A variable is a named container that holds a value. Think of it like a labeled box where you can store information and retrieve it later.

In Python, creating a variable is simple:
name = "Alice"
age = 25
height = 5.7
is_student = True

Python is dynamically typed, which means you don't need to declare the type of a variable — Python figures it out automatically based on the value you assign.

We have several basic data types:
- Strings (str): Text data, like "Hello World"
- Integers (int): Whole numbers, like 42
- Floats (float): Decimal numbers, like 3.14
- Booleans (bool): True or False values`
  },
  {
    id: "v3",
    courseId: "cs101",
    title: "If Statements and Loops",
    description: "Master control flow in Python — learn how to make decisions with if statements and repeat actions with loops.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
    duration: "24:10"
  },
  {
    id: "mv1",
    courseId: "math201",
    title: "Integration by Parts",
    description: "A comprehensive walkthrough of the integration by parts technique, with worked examples and applications.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    duration: "31:22"
  },
  {
    id: "mv2",
    courseId: "math201",
    title: "Area Between Curves",
    description: "Learn how to calculate the area of regions bounded by two or more curves using definite integrals.",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    duration: "27:05"
  }
];

export const resources: Resource[] = [
  {
    id: "r1",
    courseId: "cs101",
    title: "Course Syllabus",
    description: "Complete course syllabus including schedule, grading policy, and academic integrity guidelines.",
    type: "pdf",
    url: "#",
    fileSize: "245 KB",
    author: "Dr. Sarah Johnson",
    uploadedAt: "2026-01-10",
    content: `# CS 101 - Introduction to Computer Science
## Course Syllabus

**Instructor:** Dr. Sarah Johnson
**Office Hours:** Mon/Wed 2-4 PM, Room 412
**Email:** s.johnson@university.edu

### Course Description
This course introduces the fundamental concepts of computer science and programming using Python. Students will learn problem-solving strategies, algorithm design, and basic software development practices.

### Learning Objectives
- Write Python programs to solve computational problems
- Understand fundamental data structures and algorithms
- Apply computational thinking to real-world problems
- Debug and test programs systematically

### Grading Policy
- Assignments: 40%
- Quizzes: 20%
- Midterm Exam: 20%
- Final Project: 20%

### Academic Integrity
All submitted work must be your own. Collaboration is encouraged for discussion but not for code submission.`
  },
  {
    id: "r2",
    courseId: "cs101",
    title: "Control Flow Cheat Sheet",
    description: "Quick reference guide for Python control flow structures: if/elif/else, for loops, while loops, and break/continue.",
    type: "pdf",
    url: "#",
    fileSize: "128 KB",
    author: "Dr. Sarah Johnson",
    uploadedAt: "2026-01-28",
    content: `# Python Control Flow — Quick Reference

## If Statements
\`\`\`python
if condition:
    # code
elif another_condition:
    # code
else:
    # code
\`\`\`

## For Loops
\`\`\`python
for item in collection:
    # code

for i in range(10):
    # code
\`\`\`

## While Loops
\`\`\`python
while condition:
    # code
    # remember to update condition!
\`\`\`

## Break & Continue
- **break**: Exits the loop immediately
- **continue**: Skips to the next iteration
- **pass**: Does nothing (placeholder)

## List Comprehensions
\`\`\`python
squares = [x**2 for x in range(10)]
evens = [x for x in range(20) if x % 2 == 0]
\`\`\``
  },
  {
    id: "mr1",
    courseId: "math201",
    title: "Integration Formulas Reference",
    description: "Comprehensive reference sheet for integration formulas, techniques, and identities.",
    type: "pdf",
    url: "#",
    fileSize: "312 KB",
    author: "Prof. Michael Chen",
    uploadedAt: "2026-01-12",
    content: `# Integration Formulas Reference Sheet

## Basic Integrals
- ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C, n ≠ -1
- ∫ 1/x dx = ln|x| + C
- ∫ eˣ dx = eˣ + C
- ∫ sin(x) dx = -cos(x) + C
- ∫ cos(x) dx = sin(x) + C

## Integration by Parts
∫ u dv = uv - ∫ v du

**LIATE Rule** (choose u in this order):
1. Logarithmic functions
2. Inverse trig functions
3. Algebraic functions
4. Trigonometric functions
5. Exponential functions

## Trigonometric Identities
- sin²(x) + cos²(x) = 1
- sin²(x) = (1 - cos(2x))/2
- cos²(x) = (1 + cos(2x))/2`
  }
];

export const quizzes: Quiz[] = [
  {
    id: "q1",
    courseId: "cs101",
    title: "Data Types Quiz",
    description: "Test your knowledge of Python data types, type conversion, and basic operations.",
    timeLimit: 20,
    maxAttempts: 3,
    questions: [
      {
        id: "q1_1",
        type: "single",
        question: "Which of the following is NOT a primitive data type in Python?",
        options: ["int", "str", "array", "float"],
        correctAnswer: "array",
        points: 10
      },
      {
        id: "q1_2",
        type: "multiple",
        question: "Which of the following are valid Python boolean values? (Select all that apply)",
        options: ["True", "False", "true", "false", "1", "0"],
        correctAnswer: ["True", "False"],
        points: 10
      },
      {
        id: "q1_3",
        type: "matching",
        question: "Match each data type with its example value:",
        pairs: [
          { left: "int", right: "42" },
          { left: "float", right: "3.14" },
          { left: "str", right: '"Hello"' },
          { left: "bool", right: "True" }
        ],
        points: 20
      },
      {
        id: "q1_4",
        type: "fill",
        question: "Complete the code to convert the string '42' to an integer:",
        blanks: [
          { sentence: "num = ___(\"42\")", answer: "int" }
        ],
        points: 10
      },
      {
        id: "q1_5",
        type: "text",
        question: "Explain the difference between mutable and immutable data types in Python, and give one example of each.",
        points: 20
      }
    ]
  },
  {
    id: "q2",
    courseId: "cs101",
    title: "Control Structures Quiz",
    description: "Test your understanding of Python control flow: conditionals, loops, and iteration.",
    timeLimit: 25,
    maxAttempts: 2,
    questions: [
      {
        id: "q2_1",
        type: "single",
        question: "What will `range(2, 10, 3)` produce?",
        options: ["[2, 5, 8]", "[2, 4, 6, 8, 10]", "[3, 6, 9]", "[2, 3, 4, 5, 6, 7, 8, 9]"],
        correctAnswer: "[2, 5, 8]",
        points: 10
      },
      {
        id: "q2_2",
        type: "multiple",
        question: "Which statements can be used to exit a loop early? (Select all that apply)",
        options: ["break", "continue", "pass", "return", "exit"],
        correctAnswer: ["break", "return"],
        points: 15
      },
      {
        id: "q2_3",
        type: "fill",
        question: "Complete the while loop condition to print numbers 1 through 10:",
        blanks: [
          { sentence: "i = 1\nwhile i ___ 10:\n    print(i)\n    i += 1", answer: "<=" }
        ],
        points: 10
      },
      {
        id: "q2_4",
        type: "text",
        question: "Write a Python for loop that calculates the sum of all even numbers from 1 to 100.",
        points: 25
      }
    ]
  },
  {
    id: "mq1",
    courseId: "math201",
    title: "Integration Quiz",
    description: "Assess your ability to apply integration techniques including substitution and integration by parts.",
    timeLimit: 30,
    maxAttempts: 2,
    questions: [
      {
        id: "mq1_1",
        type: "single",
        question: "What is ∫ 2x dx?",
        options: ["x² + C", "2 + C", "x + C", "2x² + C"],
        correctAnswer: "x² + C",
        points: 10
      },
      {
        id: "mq1_2",
        type: "matching",
        question: "Match each integral with its result:",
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
        question: "Complete the integration by parts formula:",
        blanks: [
          { sentence: "∫ u dv = uv - ∫ ___ ___", answer: "v du" }
        ],
        points: 15
      },
      {
        id: "mq1_4",
        type: "text",
        question: "Evaluate ∫ x·eˣ dx using integration by parts. Show all steps.",
        points: 30
      }
    ]
  }
];

// ─── Teacher / student data ───────────────────────────────────────────────────

export interface StudentGradeEntry {
  assignmentId: string;
  assignmentTitle: string;
  courseId: string;
  type: 'assignment' | 'quiz';
  maxPoints: number;
  grade: number | null; // null = not graded yet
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

export const studentGroups = ['CS-A', 'CS-B', 'MATH-A', 'ENG-A'];

export const students: Student[] = [
  {
    id: "s001",
    name: "Alex Johnson",
    email: "alex.johnson@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    group: "CS-A",
    year: "Sophomore",
    major: "Computer Science",
    enrolledCourses: ["cs101", "math201"],
    gpa: 3.65,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Hello World Assignment", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 95, submitted: true, submittedAt: "2026-01-14", feedback: "Excellent work, clean and well-commented." },
      { assignmentId: "q1", assignmentTitle: "Data Types Quiz", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 61, submitted: true, submittedAt: "2026-01-22" },
      { assignmentId: "a6", assignmentTitle: "Variables Practice", courseId: "cs101", type: "assignment", maxPoints: 100, grade: null, submitted: false },
      { assignmentId: "ma1", assignmentTitle: "Practice Problems Set 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 92, submitted: true, submittedAt: "2026-01-19", feedback: "Good work on integration by parts." },
      { assignmentId: "mq1", assignmentTitle: "Integration Quiz", courseId: "math201", type: "quiz", maxPoints: 75, grade: null, submitted: false },
    ],
    activities: [
      { activityId: "v1", title: "Welcome to CS 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Course Syllabus", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Introduction to Variables", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-18" },
      { activityId: "v3", title: "If Statements and Loops", type: "video", courseId: "cs101", completed: false },
      { activityId: "mv1", title: "Integration by Parts", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-15" },
      { activityId: "mv2", title: "Area Between Curves", type: "video", courseId: "math201", completed: false },
    ]
  },
  {
    id: "s002",
    name: "Maria Chen",
    email: "maria.chen@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    group: "CS-A",
    year: "Sophomore",
    major: "Computer Science",
    enrolledCourses: ["cs101", "eng150"],
    gpa: 3.90,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Hello World Assignment", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 100, submitted: true, submittedAt: "2026-01-13", feedback: "Perfect submission! Great use of comments." },
      { assignmentId: "q1", assignmentTitle: "Data Types Quiz", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 68, submitted: true, submittedAt: "2026-01-21" },
      { assignmentId: "a6", assignmentTitle: "Variables Practice", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 97, submitted: true, submittedAt: "2026-01-24", feedback: "Outstanding work." },
    ],
    activities: [
      { activityId: "v1", title: "Welcome to CS 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Course Syllabus", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Introduction to Variables", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-17" },
      { activityId: "v3", title: "If Statements and Loops", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-28" },
      { activityId: "r2", title: "Control Flow Cheat Sheet", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-28" },
    ]
  },
  {
    id: "s003",
    name: "David Park",
    email: "david.park@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    group: "CS-B",
    year: "Freshman",
    major: "Computer Science",
    enrolledCourses: ["cs101"],
    gpa: 2.85,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Hello World Assignment", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 72, submitted: true, submittedAt: "2026-01-16", feedback: "Late submission. The logic is correct but needs better comments." },
      { assignmentId: "q1", assignmentTitle: "Data Types Quiz", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 45, submitted: true, submittedAt: "2026-01-23" },
      { assignmentId: "a6", assignmentTitle: "Variables Practice", courseId: "cs101", type: "assignment", maxPoints: 100, grade: null, submitted: false },
    ],
    activities: [
      { activityId: "v1", title: "Welcome to CS 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-11" },
      { activityId: "r1", title: "Course Syllabus", type: "resource", courseId: "cs101", completed: false },
      { activityId: "v2", title: "Introduction to Variables", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-20" },
      { activityId: "v3", title: "If Statements and Loops", type: "video", courseId: "cs101", completed: false },
    ]
  },
  {
    id: "s004",
    name: "Sarah Williams",
    email: "sarah.williams@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    group: "CS-B",
    year: "Sophomore",
    major: "Computer Science",
    enrolledCourses: ["cs101", "math201"],
    gpa: 3.45,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Hello World Assignment", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 88, submitted: true, submittedAt: "2026-01-15" },
      { assignmentId: "q1", assignmentTitle: "Data Types Quiz", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 58, submitted: true, submittedAt: "2026-01-22" },
      { assignmentId: "a6", assignmentTitle: "Variables Practice", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 82, submitted: true, submittedAt: "2026-01-25" },
      { assignmentId: "ma1", assignmentTitle: "Practice Problems Set 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 85, submitted: true, submittedAt: "2026-01-20" },
    ],
    activities: [
      { activityId: "v1", title: "Welcome to CS 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Course Syllabus", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Introduction to Variables", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-18" },
      { activityId: "v3", title: "If Statements and Loops", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-29" },
      { activityId: "mv1", title: "Integration by Parts", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-16" },
    ]
  },
  {
    id: "s005",
    name: "James Thompson",
    email: "james.thompson@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    group: "MATH-A",
    year: "Junior",
    major: "Mathematics",
    enrolledCourses: ["math201"],
    gpa: 3.75,
    grades: [
      { assignmentId: "ma1", assignmentTitle: "Practice Problems Set 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 96, submitted: true, submittedAt: "2026-01-18", feedback: "Excellent understanding of integration techniques." },
      { assignmentId: "mq1", assignmentTitle: "Integration Quiz", courseId: "math201", type: "quiz", maxPoints: 75, grade: 70, submitted: true, submittedAt: "2026-01-27" },
    ],
    activities: [
      { activityId: "mv1", title: "Integration by Parts", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-14" },
      { activityId: "mr1", title: "Integration Formulas Reference", type: "resource", courseId: "math201", completed: true, completedAt: "2026-01-14" },
      { activityId: "mv2", title: "Area Between Curves", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-25" },
    ]
  },
  {
    id: "s006",
    name: "Priya Patel",
    email: "priya.patel@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    group: "ENG-A",
    year: "Sophomore",
    major: "English Literature",
    enrolledCourses: ["eng150", "cs101"],
    gpa: 3.95,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Hello World Assignment", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 91, submitted: true, submittedAt: "2026-01-15" },
      { assignmentId: "q1", assignmentTitle: "Data Types Quiz", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 63, submitted: true, submittedAt: "2026-01-22" },
    ],
    activities: [
      { activityId: "v1", title: "Welcome to CS 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "r1", title: "Course Syllabus", type: "resource", courseId: "cs101", completed: true, completedAt: "2026-01-11" },
      { activityId: "v2", title: "Introduction to Variables", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-19" },
    ]
  },
  {
    id: "s007",
    name: "Liam O'Brien",
    email: "liam.obrien@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    group: "CS-A",
    year: "Freshman",
    major: "Computer Science",
    enrolledCourses: ["cs101"],
    gpa: 3.10,
    grades: [
      { assignmentId: "a3", assignmentTitle: "Hello World Assignment", courseId: "cs101", type: "assignment", maxPoints: 100, grade: 80, submitted: true, submittedAt: "2026-01-15" },
      { assignmentId: "q1", assignmentTitle: "Data Types Quiz", courseId: "cs101", type: "quiz", maxPoints: 70, grade: 52, submitted: true, submittedAt: "2026-01-22" },
      { assignmentId: "a6", assignmentTitle: "Variables Practice", courseId: "cs101", type: "assignment", maxPoints: 100, grade: null, submitted: true, submittedAt: "2026-01-26" },
    ],
    activities: [
      { activityId: "v1", title: "Welcome to CS 101", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-10" },
      { activityId: "v2", title: "Introduction to Variables", type: "video", courseId: "cs101", completed: true, completedAt: "2026-01-19" },
      { activityId: "v3", title: "If Statements and Loops", type: "video", courseId: "cs101", completed: false },
    ]
  },
  {
    id: "s008",
    name: "Aisha Nakamura",
    email: "aisha.nakamura@university.edu",
    avatarUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
    group: "MATH-A",
    year: "Junior",
    major: "Mathematics",
    enrolledCourses: ["math201", "phys101"],
    gpa: 3.55,
    grades: [
      { assignmentId: "ma1", assignmentTitle: "Practice Problems Set 1", courseId: "math201", type: "assignment", maxPoints: 100, grade: 88, submitted: true, submittedAt: "2026-01-20" },
      { assignmentId: "mq1", assignmentTitle: "Integration Quiz", courseId: "math201", type: "quiz", maxPoints: 75, grade: 62, submitted: true, submittedAt: "2026-01-28" },
    ],
    activities: [
      { activityId: "mv1", title: "Integration by Parts", type: "video", courseId: "math201", completed: true, completedAt: "2026-01-15" },
      { activityId: "mr1", title: "Integration Formulas Reference", type: "resource", courseId: "math201", completed: true, completedAt: "2026-01-16" },
      { activityId: "mv2", title: "Area Between Curves", type: "video", courseId: "math201", completed: false },
    ]
  }
];

// ─── Course Catalog (courses available to enroll in) ─────────────────────────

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
    id: "cs101", name: "Introduction to Computer Science", code: "CS 101",
    description: "Learn the fundamentals of programming and computer science using Python.",
    instructor: "Dr. Sarah Johnson", color: "bg-blue-500",
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
    credits: 3, category: "Computer Science", enrolled: 156, capacity: 200,
    schedule: "Mon/Wed 10:00–11:40", prerequisites: [], rating: 4.8,
    tags: ["programming", "python", "beginner"], alreadyEnrolled: true
  },
  {
    id: "math201", name: "Calculus II", code: "MATH 201",
    description: "Advanced calculus covering integration techniques, series, and applications.",
    instructor: "Prof. Michael Chen", color: "bg-green-500",
    imageUrl: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    credits: 4, category: "Mathematics", enrolled: 92, capacity: 120,
    schedule: "Tue/Thu 12:20–13:50", prerequisites: ["MATH 101"], rating: 4.5,
    tags: ["calculus", "integration", "mathematics"], alreadyEnrolled: true
  },
  {
    id: "eng150", name: "Academic Writing", code: "ENG 150",
    description: "Develop your academic writing and research skills for university study.",
    instructor: "Dr. Emily Brown", color: "bg-purple-500",
    imageUrl: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    credits: 3, category: "English", enrolled: 134, capacity: 150,
    schedule: "Mon/Fri 14:00–15:30", prerequisites: [], rating: 4.6,
    tags: ["writing", "research", "humanities"], alreadyEnrolled: true
  },
  {
    id: "phys101", name: "Physics I", code: "PHYS 101",
    description: "Classical mechanics, thermodynamics, and wave phenomena.",
    instructor: "Dr. James Wilson", color: "bg-orange-500",
    imageUrl: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&q=80",
    credits: 4, category: "Physics", enrolled: 78, capacity: 100,
    schedule: "Mon/Wed/Fri 8:30–10:00", prerequisites: ["MATH 101"], rating: 4.3,
    tags: ["physics", "mechanics", "lab"]
  },
  {
    id: "cs201", name: "Data Structures & Algorithms", code: "CS 201",
    description: "Deep dive into arrays, linked lists, trees, graphs, and algorithm complexity.",
    instructor: "Prof. Alan Turing Jr.", color: "bg-blue-600",
    imageUrl: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?w=800&q=80",
    credits: 4, category: "Computer Science", enrolled: 112, capacity: 150,
    schedule: "Tue/Thu 10:00–11:40", prerequisites: ["CS 101"], rating: 4.7,
    tags: ["algorithms", "data structures", "intermediate"]
  },
  {
    id: "cs301", name: "Web Development", code: "CS 301",
    description: "Full-stack web development with HTML, CSS, JavaScript, and React.",
    instructor: "Ms. Lisa Park", color: "bg-cyan-500",
    imageUrl: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    credits: 3, category: "Computer Science", enrolled: 180, capacity: 180,
    schedule: "Wed/Fri 15:40–17:10", prerequisites: ["CS 101"], rating: 4.9,
    tags: ["web", "javascript", "react", "frontend"]
  },
  {
    id: "bio101", name: "Biology I", code: "BIO 101",
    description: "Introduction to cell biology, genetics, evolution, and ecology.",
    instructor: "Dr. Nina Kowalski", color: "bg-emerald-500",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&q=80",
    credits: 4, category: "Biology", enrolled: 200, capacity: 250,
    schedule: "Mon/Wed 12:20–13:50", prerequisites: [], rating: 4.4,
    tags: ["biology", "cells", "genetics", "lab"]
  },
  {
    id: "hist101", name: "World History I", code: "HIST 101",
    description: "Survey of world civilizations from ancient times to the early modern period.",
    instructor: "Prof. Charles Dubois", color: "bg-amber-600",
    imageUrl: "https://images.unsplash.com/photo-1461360228754-6e81c478b882?w=800&q=80",
    credits: 3, category: "History", enrolled: 145, capacity: 200,
    schedule: "Tue/Thu 8:30–10:00", prerequisites: [], rating: 4.2,
    tags: ["history", "civilizations", "humanities"]
  },
  {
    id: "chem101", name: "General Chemistry I", code: "CHEM 101",
    description: "Atomic structure, chemical bonding, stoichiometry, and thermochemistry.",
    instructor: "Dr. Wei Zhang", color: "bg-teal-500",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80",
    credits: 4, category: "Chemistry", enrolled: 88, capacity: 120,
    schedule: "Mon/Wed/Fri 10:00–11:40", prerequisites: [], rating: 4.1,
    tags: ["chemistry", "lab", "science"]
  },
  {
    id: "psyc101", name: "Introduction to Psychology", code: "PSYC 101",
    description: "Survey of major psychological theories, research methods, and applications.",
    instructor: "Dr. Rachel Green", color: "bg-pink-500",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    credits: 3, category: "Psychology", enrolled: 220, capacity: 300,
    schedule: "Tue/Thu 14:00–15:30", prerequisites: [], rating: 4.7,
    tags: ["psychology", "social science", "beginner"]
  },
  {
    id: "math101", name: "Calculus I", code: "MATH 101",
    description: "Limits, derivatives, and an introduction to integration.",
    instructor: "Prof. Michael Chen", color: "bg-lime-600",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    credits: 4, category: "Mathematics", enrolled: 175, capacity: 200,
    schedule: "Mon/Wed/Fri 14:00–15:30", prerequisites: [], rating: 4.4,
    tags: ["calculus", "derivatives", "mathematics"]
  },
  {
    id: "cs401", name: "Machine Learning", code: "CS 401",
    description: "Supervised and unsupervised learning, neural networks, and practical ML projects.",
    instructor: "Dr. Yuki Tanaka", color: "bg-violet-600",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    credits: 4, category: "Computer Science", enrolled: 95, capacity: 100,
    schedule: "Tue/Thu 15:40–17:10", prerequisites: ["CS 201", "MATH 201"], rating: 4.9,
    tags: ["AI", "machine learning", "advanced", "python"]
  }
];

export const courseCategories = [...new Set(catalogCourses.map(c => c.category))];

// ─── Chat messages ────────────────────────────────────────────────────────────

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
    authorName: "Dr. Sarah Johnson", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "Welcome everyone to CS 101! Feel free to use this channel for questions about lectures, assignments, or anything related to the course. I check here every day.",
    timestamp: "2026-01-10T09:00:00"
  },
  {
    id: "msg2", courseId: "cs101", authorId: "s001",
    authorName: "Alex Johnson", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    content: "Hi Dr. Johnson! Quick question — for the Hello World assignment, do we need to include a docstring at the top of the file?",
    timestamp: "2026-01-10T14:23:00"
  },
  {
    id: "msg3", courseId: "cs101", authorId: "teacher1",
    authorName: "Dr. Sarah Johnson", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "Great question Alex! Yes, please include a docstring with your name, student ID, and a brief description of what the program does. It's good practice!",
    timestamp: "2026-01-10T15:00:00"
  },
  {
    id: "msg4", courseId: "cs101", authorId: "s002",
    authorName: "Maria Chen", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    content: "Thanks for clarifying! Also, are we allowed to use f-strings for the output, or should we stick to the basic print() with string concatenation?",
    timestamp: "2026-01-11T10:15:00"
  },
  {
    id: "msg5", courseId: "cs101", authorId: "teacher1",
    authorName: "Dr. Sarah Johnson", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "F-strings are perfectly fine! We'll cover them more formally in Week 2 but feel free to use them if you already know them.",
    timestamp: "2026-01-11T11:30:00"
  },
  {
    id: "msg6", courseId: "cs101", authorId: "s007",
    authorName: "Liam O'Brien", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    content: "I'm getting a SyntaxError on line 3 but I can't figure out why. Is anyone else having trouble with the submission format?",
    timestamp: "2026-01-13T18:45:00"
  },
  {
    id: "msg7", courseId: "cs101", authorId: "s002",
    authorName: "Maria Chen", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    content: "Liam, could you be missing a colon after a function definition? That's a common source of SyntaxErrors. Try checking if you have `def main()` without the colon.",
    timestamp: "2026-01-13T19:02:00"
  },
  {
    id: "msg8", courseId: "cs101", authorId: "s007",
    authorName: "Liam O'Brien", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&q=80",
    content: "That was exactly it! Thanks Maria 🙏",
    timestamp: "2026-01-13T19:10:00"
  },
  {
    id: "msg9", courseId: "cs101", authorId: "teacher1",
    authorName: "Dr. Sarah Johnson", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "📢 Reminder: Week 2 lecture notes are now uploaded to the Resources section. Please review them before Tuesday's class. We'll be covering variables and data types in depth.",
    timestamp: "2026-01-17T08:00:00"
  },
  {
    id: "msg10", courseId: "cs101", authorId: "s006",
    authorName: "Priya Patel", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    content: "Dr. Johnson, I noticed the Variables Practice assignment has a different format than the first one. Should we submit a single .py file or a zip with multiple files?",
    timestamp: "2026-01-18T16:30:00"
  },
  {
    id: "msg11", courseId: "cs101", authorId: "teacher1",
    authorName: "Dr. Sarah Johnson", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    content: "Single .py file please! Keep all your solutions in one file with clearly labelled sections using comments. For example:\n\n# Exercise 1: Variable declarations\n...\n\n# Exercise 2: Type conversions\n...",
    timestamp: "2026-01-18T17:15:00"
  },
  {
    id: "msg12", courseId: "cs101", authorId: "s001",
    authorName: "Alex Johnson", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    content: "Quick heads up for everyone — the campus library has a Python study group meeting on Thursdays at 5pm in Room 204. Might be helpful for those working through assignments!",
    timestamp: "2026-01-20T12:00:00"
  },
  {
    id: "msg13", courseId: "math201", authorId: "teacher2",
    authorName: "Prof. Michael Chen", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    content: "Hello MATH 201 students! Welcome to Calculus II. This channel is for course questions, hints, and announcements. Office hours are Mon/Wed 2–4 PM in Math Building Room 312.",
    timestamp: "2026-01-10T08:30:00"
  },
  {
    id: "msg14", courseId: "math201", authorId: "s005",
    authorName: "James Thompson", authorRole: "student",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    content: "Prof. Chen, for integration by parts — when choosing u and dv, is LIATE always the best strategy or are there exceptions?",
    timestamp: "2026-01-15T20:11:00"
  },
  {
    id: "msg15", courseId: "math201", authorId: "teacher2",
    authorName: "Prof. Michael Chen", authorRole: "teacher",
    authorAvatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    content: "Great question James! LIATE is a guideline, not a rule. Sometimes you'll find that the 'wrong' choice according to LIATE actually makes the integral simpler. Always try to pick u such that du is simpler, and dv such that v is easy to compute. Practice makes perfect!",
    timestamp: "2026-01-15T21:00:00"
  }
];

// ─── My Files ─────────────────────────────────────────────────────────────────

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
  { id: "f1", name: "hello_world.py", type: "code", size: "1.2 KB", courseId: "cs101", uploadedAt: "2026-01-14", url: "#" },
  { id: "f2", name: "variables_practice.py", type: "code", size: "3.8 KB", courseId: "cs101", uploadedAt: "2026-01-26", url: "#" },
  { id: "f3", name: "CS101_notes_week1.pdf", type: "pdf", size: "512 KB", courseId: "cs101", uploadedAt: "2026-01-12", url: "#" },
  { id: "f4", name: "CS101_notes_week2.pdf", type: "pdf", size: "748 KB", courseId: "cs101", uploadedAt: "2026-01-19", url: "#" },
  { id: "f5", name: "integration_practice.pdf", type: "pdf", size: "1.1 MB", courseId: "math201", uploadedAt: "2026-01-17", url: "#" },
  { id: "f6", name: "math201_problem_set.docx", type: "document", size: "234 KB", courseId: "math201", uploadedAt: "2026-01-19", url: "#" },
  { id: "f7", name: "student_id_scan.pdf", type: "pdf", size: "320 KB", uploadedAt: "2026-01-08", url: "#" },
  { id: "f8", name: "schedule_spring2026.pdf", type: "pdf", size: "180 KB", uploadedAt: "2026-01-09", url: "#" },
  { id: "f9", name: "research_links.docx", type: "document", size: "88 KB", uploadedAt: "2026-01-22", url: "#" },
];

// ─── Announcements ────────────────────────────────────────────────────────────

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
    title: "Spring 2026 Course Registration Opens January 20",
    summary: "Priority registration for seniors and juniors begins January 20. All students can register starting January 24.",
    content: `Spring 2026 course registration is now open for seniors and juniors. Sophomores and freshmen can begin registering on January 24.

**Important deadlines:**
- January 20: Priority registration (Seniors & Juniors)
- January 24: General registration opens
- February 10: Last day to add/drop without penalty
- March 1: Last day to withdraw with W grade

To register, log into the student portal and navigate to Course Registration. Make sure to meet with your academic advisor before registering if you have any questions about degree requirements.

For technical issues with registration, contact the Registrar's Office at registrar@university.edu or Room 101, Administration Building.`,
    author: "Office of the Registrar",
    authorRole: "Administration",
    authorAvatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&q=80",
    category: "academic",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    publishedAt: "2026-01-15T09:00:00",
    pinned: true,
    tags: ["registration", "academic", "important"]
  },
  {
    id: "ann2",
    title: "Library Extended Hours During Finals Week",
    summary: "The main library will be open 24/7 from January 28 through February 5 to support students during finals.",
    content: `The University Library will extend its operating hours during the upcoming finals period to help students with their study and research needs.

**Extended Hours:**
- January 28 – February 5: Open 24 hours, 7 days a week
- Computer labs will also be accessible around the clock
- Quiet study zones and group rooms will remain available
- Librarians will be on duty until midnight each day

Additional resources available:
- Laptop loan program (first come, first served)
- Extended borrowing periods — no late fees during finals week
- Virtual reference service via chat for after-hours questions

Remember to bring your student ID for after-hours access.`,
    author: "University Library",
    authorRole: "Student Services",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    category: "academic",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
    publishedAt: "2026-01-18T10:00:00",
    pinned: true,
    tags: ["library", "finals", "study"]
  },
  {
    id: "ann3",
    title: "Annual Science Fair — Call for Submissions",
    summary: "Submit your project proposal for the 2026 Annual Science Fair by February 15. Cash prizes up to $2,000.",
    content: `The Department of Sciences announces the 2026 Annual Science Fair! Students from all majors are welcome to participate.

**Prizes:**
- 1st Place: $2,000 + publication opportunity in the University Journal
- 2nd Place: $1,000
- 3rd Place: $500
- Special Category Awards (Tech Innovation, Environmental Science): $300 each

**How to Apply:**
Submit a 500-word project proposal via the Student Portal by February 15. Proposals should include the research question, methodology, and expected outcomes.

Finalists will be notified by February 22. The fair takes place March 14–15 in the Science Building Atrium.

Faculty mentors are available — contact science.fair@university.edu to be matched with a mentor in your field.`,
    author: "Dept. of Sciences",
    authorRole: "Academic Department",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    category: "event",
    imageUrl: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&q=80",
    publishedAt: "2026-01-19T11:30:00",
    tags: ["science", "competition", "research", "prize"]
  },
  {
    id: "ann4",
    title: "Campus Maintenance: Building A Elevator Out of Service",
    summary: "The elevator in Building A will be out of service January 22–24. Use Building B stairwell for access to upper floors.",
    content: `Please be advised that the main elevator in Building A will be undergoing scheduled maintenance from January 22 to January 24, 2026.

During this period:
- The elevator will be completely out of service
- Please use the stairwell on the east side of Building A
- For students requiring ADA accommodations, temporary access will be available via Building B's connecting corridor (Level 2)

If you need assistance or have accessibility concerns, please contact Facilities Management at facilities@university.edu or call ext. 4400.

We apologize for any inconvenience. Work will be completed by 5 PM on January 24.`,
    author: "Facilities Management",
    authorRole: "Campus Operations",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    category: "admin",
    publishedAt: "2026-01-20T07:00:00",
    tags: ["maintenance", "building", "accessibility"]
  },
  {
    id: "ann5",
    title: "Career Fair Spring 2026 — 50+ Companies Attending",
    summary: "The Spring Career Fair is February 12 in the Sports Complex. Bring multiple resume copies and dress professionally.",
    content: `The University Career Center is proud to host the Spring 2026 Career Fair on February 12, 2026, from 10:00 AM to 4:00 PM in the Sports Complex.

**Participating companies include:**
- Tech: Google, Microsoft, Amazon, Apple, Meta, Spotify
- Finance: Goldman Sachs, JPMorgan Chase, Deloitte
- Healthcare: Johnson & Johnson, Pfizer, Mayo Clinic
- Engineering: Boeing, SpaceX, Lockheed Martin
- And 30+ more across all industries!

**Preparation tips:**
- Upload your resume to Handshake before February 10 for company preview
- Research at least 5 companies you want to visit
- Prepare a 60-second elevator pitch
- Dress in business professional or business casual attire
- Bring 20+ copies of your resume

Free resume review sessions are available at the Career Center (Room 205, Student Union) January 27 – February 9.`,
    author: "Career Center",
    authorRole: "Student Services",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    category: "event",
    imageUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    publishedAt: "2026-01-21T09:00:00",
    tags: ["career", "jobs", "networking", "recruiting"]
  },
  {
    id: "ann6",
    title: "⚠️ Phishing Alert: Fake Scholarship Email Circulating",
    summary: "A phishing email claiming to offer a $5,000 scholarship is circulating. Do not click any links or provide personal information.",
    content: `The IT Security Office has received reports of a phishing email circulating to students claiming to be from the "University Scholarship Foundation" offering a $5,000 award.

**This email is NOT from the university. Do not:**
- Click any links in the email
- Provide your student ID, password, or financial information
- Reply to the sender

The fraudulent email subject line reads: "Congratulations! You have been selected for the $5,000 Excellence Scholarship."

If you received this email, please:
1. Do not interact with it
2. Report it to security@university.edu
3. Delete it from your inbox

If you accidentally clicked a link or provided information, contact the IT Help Desk immediately at ext. 5000.

The university will never ask for passwords or financial information via email.`,
    author: "IT Security Office",
    authorRole: "Administration",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    category: "alert",
    publishedAt: "2026-01-22T14:00:00",
    pinned: true,
    tags: ["security", "phishing", "alert", "urgent"]
  },
  {
    id: "ann7",
    title: "Basketball Team Reaches Regional Finals!",
    summary: "Our men's basketball team defeated State University 78-65 and will compete in the regional finals on February 2.",
    content: `In an exciting away game last night, the University Eagles men's basketball team defeated State University 78-65 to advance to the Regional Finals!

The team is now 18-3 on the season, their best record in a decade.

**Regional Finals:**
- Date: February 2, 2026
- Time: 7:00 PM
- Location: Regional Sports Arena, Downtown

**Watch Party on Campus:**
The Student Union will host a free watch party for all students in the Main Hall. Doors open at 6:30 PM. Free popcorn and drinks provided!

Let's rally behind our Eagles! Students attending the game in person can purchase discounted tickets ($5 with student ID) at the Athletic Office before January 30.

Go Eagles! 🦅`,
    author: "Athletics Department",
    authorRole: "Student Activities",
    authorAvatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80",
    category: "sports",
    imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80",
    publishedAt: "2026-01-23T08:00:00",
    tags: ["sports", "basketball", "finals"]
  },
  {
    id: "ann8",
    title: "New Mental Health Resources Available — Expanded Counseling Hours",
    summary: "The Counseling Center has expanded to offer same-day appointments and evening slots. Free and confidential for all students.",
    content: `The University Counseling Center has expanded its services for Spring 2026. All services remain free and confidential for enrolled students.

**New services:**
- Same-day crisis appointments (call by 9 AM)
- Evening slots until 8 PM (Mon/Wed/Thu)
- Group therapy sessions for anxiety, depression, and academic stress
- Virtual appointments available via the student portal

**How to book:**
- Online: counseling.university.edu
- Phone: ext. 6200
- Walk-in: Student Health Building, Room 110, Mon–Fri 9 AM–5 PM

**24/7 Crisis Support:**
National Crisis Line: 988 (call or text)
University Emergency Counseling: ext. 6911

Your mental health matters. Don't hesitate to reach out — talking to someone is a sign of strength.`,
    author: "Counseling Center",
    authorRole: "Student Health Services",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
    category: "admin",
    publishedAt: "2026-01-24T10:00:00",
    tags: ["mental health", "wellness", "counseling"]
  }
];

// ─── Schedule ─────────────────────────────────────────────────────────────────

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

export const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export interface ScheduleEntry {
  id: string;
  group: string;
  dayOfWeek: number; // 1=Mon … 6=Sat
  slot: number; // 1–8
  courseCode: string;
  courseName: string;
  teacherName: string;
  auditory: string;
  type: 'lecture' | 'seminar' | 'lab' | 'practice';
}

export const scheduleEntries: ScheduleEntry[] = [
  // CS-A
  { id: "sch1",  group: "CS-A", dayOfWeek: 1, slot: 2, courseCode: "CS 101",   courseName: "Intro to Computer Science",     teacherName: "Dr. Sarah Johnson",   auditory: "A-204", type: "lecture" },
  { id: "sch2",  group: "CS-A", dayOfWeek: 1, slot: 4, courseCode: "MATH 201", courseName: "Calculus II",                  teacherName: "Prof. Michael Chen",   auditory: "B-112", type: "lecture" },
  { id: "sch3",  group: "CS-A", dayOfWeek: 2, slot: 1, courseCode: "ENG 150",  courseName: "Academic Writing",             teacherName: "Dr. Emily Brown",      auditory: "C-305", type: "seminar" },
  { id: "sch4",  group: "CS-A", dayOfWeek: 2, slot: 3, courseCode: "CS 101",   courseName: "Intro to Computer Science",     teacherName: "Dr. Sarah Johnson",   auditory: "LAB-2", type: "lab" },
  { id: "sch5",  group: "CS-A", dayOfWeek: 3, slot: 2, courseCode: "MATH 201", courseName: "Calculus II",                  teacherName: "Prof. Michael Chen",   auditory: "B-112", type: "practice" },
  { id: "sch6",  group: "CS-A", dayOfWeek: 3, slot: 5, courseCode: "ENG 150",  courseName: "Academic Writing",             teacherName: "Dr. Emily Brown",      auditory: "C-301", type: "lecture" },
  { id: "sch7",  group: "CS-A", dayOfWeek: 4, slot: 1, courseCode: "CS 101",   courseName: "Intro to Computer Science",     teacherName: "Dr. Sarah Johnson",   auditory: "A-204", type: "lecture" },
  { id: "sch8",  group: "CS-A", dayOfWeek: 4, slot: 4, courseCode: "PHYS 101", courseName: "Physics I",                    teacherName: "Dr. James Wilson",     auditory: "D-101", type: "lecture" },
  { id: "sch9",  group: "CS-A", dayOfWeek: 5, slot: 3, courseCode: "MATH 201", courseName: "Calculus II",                  teacherName: "Prof. Michael Chen",   auditory: "B-210", type: "seminar" },
  { id: "sch10", group: "CS-A", dayOfWeek: 5, slot: 5, courseCode: "PHYS 101", courseName: "Physics I",                    teacherName: "Dr. James Wilson",     auditory: "LAB-1", type: "lab" },
  // CS-B
  { id: "sch11", group: "CS-B", dayOfWeek: 1, slot: 1, courseCode: "CS 101",   courseName: "Intro to Computer Science",     teacherName: "Dr. Sarah Johnson",   auditory: "A-205", type: "lecture" },
  { id: "sch12", group: "CS-B", dayOfWeek: 1, slot: 3, courseCode: "MATH 201", courseName: "Calculus II",                  teacherName: "Prof. Michael Chen",   auditory: "B-113", type: "lecture" },
  { id: "sch13", group: "CS-B", dayOfWeek: 2, slot: 2, courseCode: "CS 101",   courseName: "Intro to Computer Science",     teacherName: "Dr. Sarah Johnson",   auditory: "LAB-3", type: "lab" },
  { id: "sch14", group: "CS-B", dayOfWeek: 2, slot: 4, courseCode: "ENG 150",  courseName: "Academic Writing",             teacherName: "Dr. Emily Brown",      auditory: "C-302", type: "seminar" },
  { id: "sch15", group: "CS-B", dayOfWeek: 3, slot: 1, courseCode: "MATH 201", courseName: "Calculus II",                  teacherName: "Prof. Michael Chen",   auditory: "B-113", type: "practice" },
  { id: "sch16", group: "CS-B", dayOfWeek: 4, slot: 2, courseCode: "CS 101",   courseName: "Intro to Computer Science",     teacherName: "Dr. Sarah Johnson",   auditory: "A-205", type: "lecture" },
  { id: "sch17", group: "CS-B", dayOfWeek: 4, slot: 5, courseCode: "PHYS 101", courseName: "Physics I",                    teacherName: "Dr. James Wilson",     auditory: "D-102", type: "lecture" },
  { id: "sch18", group: "CS-B", dayOfWeek: 5, slot: 2, courseCode: "MATH 201", courseName: "Calculus II",                  teacherName: "Prof. Michael Chen",   auditory: "B-210", type: "seminar" },
  { id: "sch19", group: "CS-B", dayOfWeek: 5, slot: 4, courseCode: "PHYS 101", courseName: "Physics I",                    teacherName: "Dr. James Wilson",     auditory: "LAB-1", type: "lab" },
  { id: "sch20", group: "CS-B", dayOfWeek: 6, slot: 2, courseCode: "ENG 150",  courseName: "Academic Writing",             teacherName: "Dr. Emily Brown",      auditory: "C-305", type: "lecture" },
  // MATH-A
  { id: "sch21", group: "MATH-A", dayOfWeek: 1, slot: 2, courseCode: "MATH 201", courseName: "Calculus II",              teacherName: "Prof. Michael Chen",   auditory: "B-201", type: "lecture" },
  { id: "sch22", group: "MATH-A", dayOfWeek: 1, slot: 4, courseCode: "PHYS 101", courseName: "Physics I",               teacherName: "Dr. James Wilson",     auditory: "D-103", type: "lecture" },
  { id: "sch23", group: "MATH-A", dayOfWeek: 2, slot: 3, courseCode: "MATH 201", courseName: "Calculus II",              teacherName: "Prof. Michael Chen",   auditory: "B-201", type: "practice" },
  { id: "sch24", group: "MATH-A", dayOfWeek: 3, slot: 1, courseCode: "PHYS 101", courseName: "Physics I",               teacherName: "Dr. James Wilson",     auditory: "LAB-4", type: "lab" },
  { id: "sch25", group: "MATH-A", dayOfWeek: 3, slot: 3, courseCode: "MATH 201", courseName: "Calculus II",              teacherName: "Prof. Michael Chen",   auditory: "B-202", type: "seminar" },
  { id: "sch26", group: "MATH-A", dayOfWeek: 4, slot: 4, courseCode: "CHEM 101", courseName: "General Chemistry I",      teacherName: "Dr. Wei Zhang",        auditory: "CHEM-1", type: "lecture" },
  { id: "sch27", group: "MATH-A", dayOfWeek: 5, slot: 2, courseCode: "CHEM 101", courseName: "General Chemistry I",      teacherName: "Dr. Wei Zhang",        auditory: "CHEM-LAB", type: "lab" },
  { id: "sch28", group: "MATH-A", dayOfWeek: 5, slot: 5, courseCode: "PHYS 101", courseName: "Physics I",               teacherName: "Dr. James Wilson",     auditory: "D-103", type: "practice" },
  // ENG-A
  { id: "sch31", group: "ENG-A", dayOfWeek: 1, slot: 3, courseCode: "ENG 150",  courseName: "Academic Writing",          teacherName: "Dr. Emily Brown",      auditory: "C-401", type: "lecture" },
  { id: "sch32", group: "ENG-A", dayOfWeek: 2, slot: 1, courseCode: "HIST 101", courseName: "World History I",           teacherName: "Prof. Charles Dubois", auditory: "E-201", type: "lecture" },
  { id: "sch33", group: "ENG-A", dayOfWeek: 2, slot: 4, courseCode: "CS 101",   courseName: "Intro to Computer Science", teacherName: "Dr. Sarah Johnson",    auditory: "LAB-5", type: "lab" },
  { id: "sch34", group: "ENG-A", dayOfWeek: 3, slot: 2, courseCode: "ENG 150",  courseName: "Academic Writing",          teacherName: "Dr. Emily Brown",      auditory: "C-401", type: "seminar" },
  { id: "sch35", group: "ENG-A", dayOfWeek: 3, slot: 5, courseCode: "HIST 101", courseName: "World History I",           teacherName: "Prof. Charles Dubois", auditory: "E-202", type: "seminar" },
  { id: "sch36", group: "ENG-A", dayOfWeek: 4, slot: 1, courseCode: "CS 101",   courseName: "Intro to Computer Science", teacherName: "Dr. Sarah Johnson",    auditory: "A-204", type: "lecture" },
  { id: "sch37", group: "ENG-A", dayOfWeek: 5, slot: 3, courseCode: "ENG 150",  courseName: "Academic Writing",          teacherName: "Dr. Emily Brown",      auditory: "C-402", type: "practice" },
  { id: "sch38", group: "ENG-A", dayOfWeek: 5, slot: 5, courseCode: "HIST 101", courseName: "World History I",           teacherName: "Prof. Charles Dubois", auditory: "E-201", type: "lecture" },
];

export const teacherNames = [
  "Dr. Sarah Johnson",
  "Prof. Michael Chen",
  "Dr. Emily Brown",
  "Dr. James Wilson",
  "Dr. Wei Zhang",
  "Prof. Charles Dubois",
];
