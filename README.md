# 🎓 Mints — Современная образовательная платформа (Enterprise LMS)

[Live Demo](https://xminttea.github.io/lms-platform/)

[![Production CI Pipeline](https://github.com/xMintTea/lms-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/xMintTea/lms-platform/actions/workflows/ci.yml)
[![API Integration & Frontend Build](https://github.com/xMintTea/lms-platform/actions/workflows/e2e-smoke.yml/badge.svg)](https://github.com/xMintTea/lms-platform/actions/workflows/e2e-smoke.yml)
[![Infrastructure & Security Audit](https://github.com/xMintTea/lms-platform/actions/workflows/infra-security.yml/badge.svg)](https://github.com/xMintTea/lms-platform/actions/workflows/infra-security.yml)
[![Deploy Static Demo to GitHub Pages](https://github.com/xMintTea/lms-platform/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/xMintTea/lms-platform/actions/workflows/deploy-pages.yml)

**Mints** — высокопроизводительная система управления обучением (LMS), спроектированная как лёгкая, быстрая и отказоустойчивая альтернатива монолитным решениям (Moodle) для организаций СПО и вузов.

Проект построен на архитектуре монорепозитория со **сквозной типизацией (End-to-End Type Safety)** от схемы базы данных до UI-компонентов без необходимости кодогенерации.

---

## 🏗 Архитектура системы

```mermaid
graph LR
    Client["TanStack Start (SSR / Client)"] -->|"tRPC + Zod"| Gateway["Hono API Gateway"]
    Gateway -->|"Session & RBAC"| Auth["Better Auth"]
    Gateway -->|"Type-Safe Queries"| ORM["Drizzle ORM"]
    ORM -->|"Persistence"| DB[("PostgreSQL 16 / PGlite")]
    Gateway -.->|"Cache Layer"| Redis[("Redis 7")]
    Gateway -.->|"Media & Files"| S3[("MinIO S3")]
```

---

## 🛠 Технологический стек

| Слой | Технологии | Назначение |
| :--- | :--- | :--- |
| **Frontend** | TanStack Start, TanStack Router, TanStack Query, Tailwind CSS v4, Radix UI | Файловый роутинг, SSR, оптимистичные обновления кэша и адаптивный интерфейс |
| **API Gateway** | Hono, tRPC v11, Zod | Высокоскоростная маршрутизация, валидация контрактов на лету, `secureHeaders`, CORS |
| **Auth & RBAC** | Better Auth | Управление сессиями, хэширование паролей, ролевая модель (`student` / `teacher` / `admin`) |
| **Database & ORM** | Drizzle ORM, PostgreSQL 16 (PGlite / Docker) | Строго типизированные SQL-запросы, декларативные миграции и визуальный контроль через Drizzle Studio |
| **DevOps & CI/CD** | GitHub Actions, Docker Compose, pnpm Workspaces, Biome | 3 независимых CI-пайплайна (проверка типов, E2E smoke-тесты, аудит безопасности и Docker-инфраструктуры) |

---

## ✨ Ключевая функциональность

* **Кабинет студента:** дашборд прогресса по курсам, интерактивный каталог с записью в один клик, загрузка файлов, просмотр видеолекций с транскрипцией и текстовых материалов.
* **Интерактивное тестирование (5 механик):** одиночный выбор, множественный выбор, сопоставление пар, заполнение пропусков в коде/тексте, развёрнутые ответы с таймером и автоматическим подсчётом баллов.
* **Динамическое расписание:** фильтрация недельной сетки занятий по студенческим группам и преподавателям с индикацией типов пар и аудиторий.
* **Аналитика преподавателя (Teacher View):** сводная статистика успеваемости по группам и курсам, отслеживание прогресса активностей и статус проверки работ.
* **Коммуникации:** ленты объявлений с фильтрацией по категориям и встроенные чаты по каждому курсу.

---

## 📂 Структура монорепозитория

```text
lms-platform/
├── .github/workflows/       # Автоматизированные CI/CD пайплайны (TypeCheck, E2E Smoke, Infra Audit)
├── apps/
│   ├── api/                 # Backend: Hono + tRPC + BetterAuth + Drizzle ORM
│   │   ├── src/db/          # Схема PostgreSQL, инстанс БД и сидер данных
│   │   ├── src/routers.ts   # Типобезопасные tRPC-процедуры и Zod-валидация
│   │   └── drizzle.config.ts
│   └── web/                 # Frontend: TanStack Start + TanStack Query + UI
│       ├── src/routes/      # Файловый роутинг приложения
│       └── src/pages/       # Страницы и модули платформы
├── docker-compose.yml       # Production-конфигурация (PostgreSQL 16 + Redis 7 + MinIO S3)
└── pnpm-workspace.yaml      # Конфигурация монорепозитория
```

---

## 🚀 Быстрый старт (Локальный запуск)

### 1. Установка зависимостей
```bash
pnpm install
```

### 2. Инициализация и наполнение базы данных (PostgreSQL / PGlite)
```bash
pnpm --dir apps/api exec drizzle-kit push --config=drizzle.config.ts
pnpm --dir apps/api exec tsx src/db/seed.ts
```

### 3. Запуск в режиме разработки
В двух параллельных терминалах:
```bash
# Терминал 1: API Gateway (http://localhost:4000)
pnpm --dir apps/api dev

# Терминал 2: Web Application (http://localhost:3000)
pnpm --dir apps/web dev
```

### 4. Визуальный просмотр БД (Drizzle Studio)
```bash
pnpm --dir apps/api exec drizzle-kit studio --config=drizzle.config.ts
```

---

## 🛡 Автоматизация и качество кода (CI/CD)

В репозитории настроены 3 независимых конвейера в **GitHub Actions**:
1. **Type Safety CI (`ci.yml`)** — статический анализ и проверка сквозной типизации TypeScript.
2. **API Integration & Frontend Build (`e2e-smoke.yml`)** — запуск живого Hono-сервера, прогон HTTP-проверок (`/health`, tRPC-эндпоинты) и сборка продакшн-бандла TanStack Start.
3. **Infrastructure & Security Audit (`infra-security.yml`)** — валидация `docker-compose.yml`, аудит уязвимостей зависимостей (`pnpm audit`) и интеграционная проверка контейнеров PostgreSQL 16 и Redis 7.
