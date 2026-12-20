# Архітектура TripMates

## Частини системи

```mermaid
flowchart LR
  Browser["Браузер: SPA React"] -- "HTTPS, JSON, Bearer JWT" --> API["REST API: Express 5"]
  API -- "Prisma 7 + pg" --> DB[("PostgreSQL")]
  Shared["@tripmates/shared: схеми Zod і типи"] -.-> Browser
  Shared -.-> API
```

Правила валідації живуть в одному місці, у пакеті `shared`. Клієнт перевіряє ними форми через `zodResolver`. Сервер незалежно від клієнта перевіряє тіло, параметри й query кожного запиту (`server/src/http/parse.ts`).

## Сервер: шари

```
routes → controllers → services → repositories → db → generated (Prisma Client)
                         ↓            ↓
                       domain       errors
middleware → http, security, config
```

| Шар | Відповідальність | Може імпортувати |
| --- | --- | --- |
| `routes` | URL, метод, middleware | `controllers`, `middleware` |
| `controllers` | розбір запиту через Zod, HTTP-статус відповіді | `services`, `http` |
| `services` | правила доступу й бізнес-правила | `repositories`, `domain`, `security`, `errors` |
| `repositories` | запити Prisma, перетворення рядків БД у контракти | `db`, `generated`, `errors` |
| `domain` | чисті функції: частки витрат, баланси, перекази | лише `@tripmates/shared` |
| `middleware` | автентифікація, обробка помилок, 404 | `http`, `security`, `errors`, `config` |
| `http` | розбір через Zod, контекст користувача, схеми параметрів | `errors` |
| `security` | bcrypt, JWT | `config` |
| `db` | екземпляр PrismaClient | `config`, `generated` |
| `config` | змінні оточення, логер | - |

Що гарантує лінтер (`server/eslint.config.js`):

- `boundaries/dependencies`: напрямки імпортів з таблиці вище; решта заборонена. Сервіси не можуть імпортувати `*.mapper.ts`, тож об'єкти `Date` і рядки БД не виходять за межі репозиторіїв.
- Власники npm-пакетів: `express` лише в `app`, `routes`, `controllers`, `middleware`, `http`; `@prisma/*` лише в `db` і `repositories`; `bcryptjs` і `jsonwebtoken` лише в `security`; `zod` лише в `http` і `config`.
- `process.env` читається лише в `src/config/env.ts`.
- Імена файлів: `*.routes.ts`, `*.controller.ts`, `*.service.ts`, `*.repository.ts` / `*.mapper.ts`, решта - kebab-case. Верхній рівень `src/` - лише відомі шари (`check-file/folder-naming-convention`).
- `boundaries/no-unknown-files`: файл поза відомими шарами - помилка.

## Клієнт: Feature-Sliced Design

```
app → pages → widgets → features → entities → shared
```

| Шар | Слайси | Призначення |
| --- | --- | --- |
| `app` | - | провайдери, маршрутизатор, захищені маршрути, глобальні стилі |
| `pages` | `home`, `trips`, `trip`, `trip-new`, `trip-edit`, `login`, `register`, `about`, `not-found` | склад сторінки, параметри маршруту |
| `widgets` | `app-header`, `trip-list`, `trip-header`, `trip-overview`, `activity-plan`, `expense-list`, `balance-board`, `member-list` | самодостатні блоки сторінки |
| `features` | `auth-*`, `trip-editor`, `trip-filters`, `trip-delete`, `member-*`, `activity-*`, `expense-*`, `settlement-*`, `theme-toggle` | дії користувача: форми, видалення, фільтри |
| `entities` | `session`, `trip`, `member`, `activity`, `expense`, `settlement` | API сутності, ключі кешу, відображення сутності |
| `shared` | сегменти `api`, `config`, `lib`, `ui` | HTTP-клієнт, утиліти, бібліотека компонентів |

Що гарантує лінтер (`client/eslint.config.js`):

- Шар імпортує лише нижчі шари. Слайс одного шару не бачить інший слайс того самого шару.
- Між слайсами імпорт можливий лише через публічний API `index.ts`, а не через внутрішні файли.
- `axios` - лише `shared`; `react-hook-form` - `features` і `shared`; `@hookform/resolvers` - `features`; `zustand` - `entities` і `features`; `@tanstack/react-query` - `app`, `entities`, `features`, `shared`.
- Чистота компонентів: правила React Compiler з `eslint-plugin-react-hooks` 7 (`purity`, `immutability`, `refs`, `set-state-in-render`, `static-components`), `@eslint-react` (заборона вкладених визначень компонентів, ключів-індексів, нестабільних значень контексту), `react-refresh/only-export-components`.
- Доступність: `eslint-plugin-jsx-a11y-x` (strict).
- Пряме звернення до DOM (`document.getElementById`, `querySelector*`) заборонене, крім точки входу `main.tsx`.
- Імена: компоненти `.tsx` - PascalCase, інші файли - camelCase, папки - kebab-case.

## Спільні ліміти (`eslint.base.js`)

| Правило | Ліміт |
| --- | --- |
| Довжина функції | 40 рядків (компонент `.tsx` - 80) |
| Довжина файлу | 200 рядків |
| Цикломатична складність | 8 |
| Когнітивна складність (sonarjs) | 10 |
| Вкладеність блоків | 3 |
| Параметрів функції | 3 (обробник помилок Express - 4) |
| Інструкцій у функції | 15 |
| Вкладених колбеків | 3 |

Також: `any` заборонено, `eslint-disable` лише з описом причини, імпорти впорядковані, циклічні залежності й default-експорти заборонені, булеві змінні мають префікс `is/has/can/should/was/will`.

## Модель даних

```mermaid
erDiagram
  users ||--o{ trip_members : "бере участь"
  trips ||--o{ trip_members : "має"
  trips ||--o{ activities : "план"
  trips ||--o{ expenses : "витрати"
  trips ||--o{ settlements : "перекази"
  trip_members ||--o{ expenses : "платить (trip_id, paid_by_id)"
  expenses ||--o{ expense_shares : "ділиться (expense_id, trip_id)"
  trip_members ||--o{ expense_shares : "частка (trip_id, user_id)"
  trip_members ||--o{ settlements : "from / to"
```

Суми зберігаються в копійках (`INTEGER`), дати поїздки - `DATE`. Організатор - учасник із роллю `owner`, окремого поля власника в `trips` немає.

Інваріанти, які гарантує база даних:

- Платник витрати, учасник частки, відправник і отримувач переказу є учасниками тієї самої поїздки (складені зовнішні ключі на `trip_members(trip_id, user_id)`).
- Частка належить витраті тієї самої поїздки (складений ключ на `expenses(id, trip_id)`).
- Сума часток дорівнює сумі витрати. Це відкладений тригер-обмеження `check_expense_shares_total`: він перевіряє суму під час коміту транзакції, тож витрату й частки треба записувати в одній транзакції.
- У поїздки не більше одного організатора (частковий унікальний індекс `trip_members_single_owner_key`).
- `end_date >= start_date`, `budget >= 0`, сума витрати й переказу `> 0`, частка `>= 0`, переказ не самому собі, час пункту плану у форматі ГГ:ХХ (CHECK-обмеження).
- Повтор створення з тим самим ключем ідемпотентності не створить дубля: ключ записується в `idempotency_keys` у тій самій транзакції, що й запис, а первинний ключ `(user_id, key)` не дає двом паралельним запитам пройти обом.
- Пошта користувача унікальна. Учасник не повторюється в поїздці, частка учасника не повторюється у витраті (первинні ключі).

Правила, які тримаються лише в коді (схеми Zod і сервіси), без обмеження БД:

- у поїздки є організатор: його рядок створюється разом із поїздкою (`trips.repository.ts`), а вилучити організатора сервіс не дає (`members.service.ts`);
- дата пункту плану в межах дат поїздки (`activities.service.ts`). Тригер тут не підходить: зміна дат поїздки тоді блокувалася б пунктами плану поза новим діапазоном;
- вилучити учасника з витратами чи переказами не можна (`members.service.ts`; зовнішні ключі `NO ACTION` додатково не дадуть видалити рядок).

## Нормалізація

Функціональні залежності та нормальна форма кожної таблиці:

| Таблиця | Ключі | Залежності | Форма |
| --- | --- | --- | --- |
| `users` | `id`, `email` | `id → email, name, password_hash, created_at`; `email → id` | BCNF: обидва детермінанти - потенційні ключі |
| `trips` | `id` | `id → title, destination, start_date, end_date, budget, currency, status, description, …` | BCNF |
| `trip_members` | `(trip_id, user_id)` | `(trip_id, user_id) → role, joined_at` | BCNF |
| `activities` | `id` | `id → trip_id, title, date, time, location, notes, category, created_by_id` | BCNF |
| `expenses` | `id`, `(id, trip_id)` | `id → trip_id, title, amount, category, spent_on, paid_by_id, split_mode, …` | BCNF |
| `expense_shares` | `(expense_id, user_id)` | `(expense_id, user_id) → amount`; `expense_id → trip_id` | 1НФ: свідома денормалізація, див. нижче |
| `idempotency_keys` | `(user_id, key)` | `(user_id, key) → resource_type, resource_id, created_at` | BCNF; `resource_id` без зовнішнього ключа, бо вказує на різні таблиці залежно від `resource_type` |
| `settlements` | `id` | `id → trip_id, from_user_id, to_user_id, amount, paid_on, note, created_by_id` | BCNF |

Рішення, що прибирають аномалії:

- Окремого `owner_id` у `trips` немає, організатор - рядок `trip_members` з `role = 'owner'`. Інакше власник зберігався б двічі й міг розійтися з роллю (аномалія оновлення).
- Похідні значення не зберігаються: витрачено по поїздці, кількість учасників і баланси рахуються запитами. Розсинхрону між сумами немає.
- Видалення поїздки каскадно видаляє учасників, план, витрати, частки й перекази (`ON DELETE CASCADE`). Сирітських рядків не лишається.
- Видалити учасника, на якого посилаються витрати, частки чи перекази, не можна (`NO ACTION`), тож історія грошей не втрачається (аномалія видалення).

Свідомі відступи:

- `expense_shares.trip_id` залежить від частини ключа (`expense_id → trip_id`), тобто таблиця не в 2НФ. Колонка потрібна, щоб складений зовнішній ключ `(trip_id, user_id) → trip_members` гарантував, що учасник частки належить до поїздки витрати. Розходження з `expenses.trip_id` неможливе: ключ `(expense_id, trip_id) → expenses(id, trip_id)` з `ON UPDATE CASCADE` тримає значення однаковими. Альтернатива без дублювання - тригер на перевірку членства.
- `expenses.amount` дорівнює сумі часток, тобто є похідним. Його зберігають як факт, який вводить користувач, а розходження з частками блокує тригер-обмеження.
- `expenses.split_mode` не впливає на гроші, він лише каже формі редагування, у якому режимі відкривати витрату. Частки при рівному поділі зберігаються готовими, як знімок на момент запису.

## Стан на клієнті

| Дані | Де | Чому |
| --- | --- | --- |
| Токен і користувач | Zustand (`entities/session`) з `persist` у localStorage | потрібні HTTP-клієнту й охоронцям маршрутів поза React |
| Тема | Zustand (`features/theme-toggle`) з `persist` | вибір користувача між візитами |
| Дані сервера | TanStack Query, ключі в `entities/*/api` | кеш між сторінками, повтор запиту, інвалідація після змін |
| Фільтри списку поїздок | параметри URL | посилання зберігає пошук і сторінку |
| Значення форм | React Hook Form | неконтрольовані поля без зайвих рендерів |

Токен зберігається в localStorage, бо клієнт і API розгорнуто на різних доменах. Ризик XSS зменшують екранування React і заголовки helmet на API.
