# Контракт REST API

Базова адреса: `/api`. Формат — JSON. Захищені маршрути вимагають заголовок `Authorization: Bearer <token>`. Типи тіл і відповідей описано в пакеті `shared/src`.

Формат помилки для всіх відповідей 4xx/5xx:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Перевірте правильність заповнення полів", "fields": { "endDate": "Дата завершення не може бути раніше дати початку" } } }
```

`code`: `VALIDATION_ERROR` (400), `UNAUTHORIZED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` (409), `RATE_LIMITED` (429), `INTERNAL_ERROR` (500). Поле `fields` є лише в помилках валідації. Ключ — шлях до поля, наприклад `shares.1.amount`. Суми передаються цілим числом копійок, дати — рядком `РРРР-ММ-ДД`.

## Повторні запити

`POST /trips`, `POST /trips/:tripId/expenses` і `POST /trips/:tripId/settlements` приймають необовʼязковий заголовок `Idempotency-Key: <uuid>`. Повтор запиту з тим самим ключем від того самого користувача повертає запис, створений першим запитом, а не створює дубль. Ключ, уже використаний для запису іншого типу, дає 409. Клієнт генерує новий ключ для кожної спроби створення.

## Автентифікація

| Метод і шлях | Тіло | Відповідь |
| --- | --- | --- |
| `POST /auth/register` | `{ name, email, password }` | 201 `{ user, token }`; 400; 409 пошта зайнята |
| `POST /auth/login` | `{ email, password }` | 200 `{ user, token }`; 400; 401 невірні дані |

На `register` і `login` діє ліміт: 10 запитів з однієї IP-адреси за 15 хвилин сумарно на обидва маршрути, далі 429 `RATE_LIMITED`. Лічильник зберігається в памʼяті процесу.

## Поїздки

| Метод і шлях | Тіло / параметри | Відповідь |
| --- | --- | --- |
| `GET /trips` | `search`, `status` (`planned`, `completed`, `cancelled`), `sortBy` (`startDate`, `title`, `createdAt`), `order` (`asc`, `desc`), `page` (≥ 1), `pageSize` (1–50, типово 9) | 200 `Paginated<TripSummary>` — лише поїздки, де користувач учасник |
| `POST /trips` | `TripInput` | 201 `TripDetails`; автор стає організатором |
| `GET /trips/:tripId` | — | 200 `TripDetails`; 404, якщо поїздки немає або користувач не учасник |
| `PUT /trips/:tripId` | `TripInput` | 200 `TripDetails`; 403 не організатор |
| `DELETE /trips/:tripId` | — | 204; 403 не організатор |
| `GET /trips/:tripId/balances` | — | 200 `TripBalances` |

## Учасники

| Метод і шлях | Тіло | Відповідь |
| --- | --- | --- |
| `POST /trips/:tripId/members` | `{ email }` | 201 `Member`; 403 не організатор; 404 користувача не знайдено; 409 уже учасник |
| `DELETE /trips/:tripId/members/:userId` | — | 204; 403 вилучати інших може лише організатор; 409 організатора вилучити не можна або учасник має витрати чи перекази |

## План поїздки

| Метод і шлях | Тіло | Відповідь |
| --- | --- | --- |
| `GET /trips/:tripId/activities` | — | 200 `Activity[]`, впорядковані за датою й часом |
| `POST /trips/:tripId/activities` | `ActivityInput` | 201 `Activity`; 400, якщо дата поза межами поїздки |
| `GET /trips/:tripId/activities/:activityId` | — | 200 `Activity`; 404 |
| `PUT /trips/:tripId/activities/:activityId` | `ActivityInput` | 200 `Activity`; 403 не автор і не організатор |
| `DELETE /trips/:tripId/activities/:activityId` | — | 204; 403 |

## Витрати

| Метод і шлях | Тіло / параметри | Відповідь |
| --- | --- | --- |
| `GET /trips/:tripId/expenses` | `category`, `paidById` | 200 `Expense[]` |
| `POST /trips/:tripId/expenses` | `ExpenseInput` | 201 `Expense`; 400, якщо платник чи учасники частки не з поїздки або частки не сходяться з сумою |
| `GET /trips/:tripId/expenses/:expenseId` | — | 200 `Expense`; 404 |
| `PUT /trips/:tripId/expenses/:expenseId` | `ExpenseInput` | 200 `Expense`; 403 не автор і не організатор |
| `DELETE /trips/:tripId/expenses/:expenseId` | — | 204; 403 |

`ExpenseInput` — дискримінований union за `splitMode`:

```json
{ "title": "Таксі", "amount": 45000, "category": "transport", "spentOn": "2027-07-10", "paidById": "<uuid>", "splitMode": "equal", "participantIds": ["<uuid>", "<uuid>"] }
```

```json
{ "title": "Квитки", "amount": 30000, "category": "tickets", "spentOn": "2027-07-11", "paidById": "<uuid>", "splitMode": "exact", "shares": [{ "userId": "<uuid>", "amount": 20000 }, { "userId": "<uuid>", "amount": 10000 }] }
```

## Перекази

| Метод і шлях | Тіло | Відповідь |
| --- | --- | --- |
| `GET /trips/:tripId/settlements` | — | 200 `Settlement[]` |
| `POST /trips/:tripId/settlements` | `{ fromUserId, toUserId, amount, paidOn, note }` | 201 `Settlement`; 400, якщо сторони не учасники або це переказ самому собі |
| `DELETE /trips/:tripId/settlements/:settlementId` | — | 204; 403 не автор і не організатор |

## Службові

| Метод і шлях | Відповідь |
| --- | --- |
| `GET /health` | 200 `{ "status": "ok" }` |
