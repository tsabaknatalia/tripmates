# TripMates

Вебзастосунок для планування спільних подорожей та обліку спільних витрат учасників. Рівень складності - A: клієнт React + TypeScript, власний REST API на Node.js, база даних PostgreSQL, автентифікація JWT.

- Розгорнутий застосунок: https://tripmates-sage.vercel.app
- API: https://tripmates-api-54ra.onrender.com/api
- Макет Figma: https://www.figma.com/design/aji59rDPFNEzzMbOsSJ6yY/TripMates?node-id=1-434

## Можливості

- Реєстрація та вхід; паролі зберігаються як хеші bcrypt, доступ до API - за JWT.
- Поїздки: створення, редагування й видалення організатором; список з пошуком, фільтром за статусом, сортуванням і пагінацією; параметри списку зберігаються в URL.
- Учасники: запрошення за поштою зареєстрованого користувача, вилучення організатором, вихід із поїздки.
- План поїздки по днях: пункти з датою, часом, місцем і категорією.
- Витрати: поділ порівну між обраними учасниками або точними сумами; фільтри за категорією й платником.
- Баланси: скільки заплатив і скільки мав заплатити кожен, мінімальний список переказів, запис і скасування переказів.
- Огляд поїздки: відлік днів до поїздки, використання бюджету.
- Стани завантаження, помилки з повтором, порожні списки; світла й темна тема; ліниве завантаження сторінок.

## Стек

| Частина | Технології |
| --- | --- |
| Клієнт | React 19, TypeScript 6 (strict), Vite 8, React Router 7, TanStack Query 5, Zustand 5, React Hook Form 7, Zod 4, axios, CSS-модулі |
| Сервер | Node.js ≥ 20.19, Express 5, Prisma 7 (адаптер `@prisma/adapter-pg`), PostgreSQL, jsonwebtoken, bcryptjs, helmet, cors |
| Спільне | пакет `@tripmates/shared`: схеми Zod і типи контрактів API для клієнта й сервера |
| Якість | ESLint 10 з межами архітектури (`eslint-plugin-boundaries`), Vitest |

Архітектура й правила, які перевіряє лінтер, описані в [docs/architecture.md](docs/architecture.md); контракт API - у [docs/api.md](docs/api.md).

## Структура репозиторію

```
shared/   спільні схеми Zod і типи контрактів (npm workspace @tripmates/shared)
server/   REST API: routes → controllers → services → repositories, Prisma-схема й міграції
client/   SPA за Feature-Sliced Design: app → pages → widgets → features → entities → shared
docs/     архітектура та контракт API
```

## Запуск локально

Потрібні Node.js 20.19+ (або 22.12+) і PostgreSQL.

1. Встановити залежності в корені репозиторію:
   ```bash
   npm install
   ```
2. Створити базу даних, наприклад `tripmates`, і файли оточення з прикладів:
   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```
   У `server/.env` вказати `DATABASE_URL`, `JWT_SECRET` (щонайменше 32 випадкові символи) і `CORS_ORIGINS`.
3. Зібрати спільний пакет, застосувати міграції та, за бажанням, заповнити демо-даними:
   ```bash
   npm run build -w shared
   npm run db:migrate -w server
   npm run db:seed -w server
   ```
4. Запустити сервер і клієнт у двох терміналах:
   ```bash
   npm run dev:server
   npm run dev:client
   ```
   Клієнт: http://localhost:5173, API: http://localhost:4000/api.

### Змінні оточення

| Змінна | Де | Призначення | Типово |
| --- | --- | --- | --- |
| `DATABASE_URL` | server | рядок підключення PostgreSQL | - |
| `JWT_SECRET` | server | ключ підпису токенів, ≥ 32 символи | - |
| `JWT_TTL_SECONDS` | server | строк дії токена | `604800` (7 днів) |
| `PORT` | server | порт API | `4000` |
| `CORS_ORIGINS` | server | дозволені адреси клієнта через кому, обовʼязкова | - |
| `NODE_ENV` | server | `development`, `production` або `test` | `development` |
| `VITE_API_URL` | client | адреса API | `http://localhost:4000/api` |

Сервер перевіряє змінні під час старту й не запускається з некоректними значеннями.

### Тестові облікові дані

Після `npm run db:seed -w server` доступні вигадані користувачі з паролем `Demo12345`: `anna@tripmates.test` (організатор демо-поїздки), `bohdan@tripmates.test`, `olena@tripmates.test`.

## Скрипти

| Команда (з кореня) | Дія |
| --- | --- |
| `npm run lint` | ESLint у всіх пакетах, будь-яке попередження - помилка |
| `npm run typecheck` | перевірка типів TypeScript у всіх пакетах |
| `npm test` | модульні тести Vitest: схеми, гроші, баланси |
| `npm run build` | збірка shared, server і client; збірка клієнта спершу проганяє ESLint |

## Розгортання

- База даних: Neon або Supabase (PostgreSQL).
- Сервер (Render): збірка `npm ci && npm run build -w shared && npm run build -w server`, старт `npm run db:migrate -w server && npm run start -w server`; змінні оточення - у налаштуваннях сервісу, `CORS_ORIGINS` - адреса клієнта на Vercel.
- Клієнт (Vercel): корінь - `client`, збірка `npm run build`, змінна `VITE_API_URL`; `client/vercel.json` повертає `index.html` для маршрутів SPA.
