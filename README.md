# Сервис асинхронной проверки списка URL

REST API для асинхронной проверки списка URL. Express + TypeScript, хранение в памяти.

Фронтенд: [fe-url-checker](https://github.com/zhasoff/fe-url-checker)

## Запуск

```bash
npm install
npm run dev
```

Сервер поднимется на http://localhost:3001

### Docker

```bash
docker compose up --build
```

## API

### POST /api/jobs

Создает задание на проверку.

```json
{
  "urls": ["https://example.com", "https://google.com"]
}
```

Ответ: `{ "jobId": "..." }`

### GET /api/jobs

Список заданий: id, дата создания, статус (`pending`, `in_progress`, `completed`, `cancelled`, `failed`), количество URL и статистика (успешно / с ошибкой).

### GET /api/jobs/:id

Детали задания. По каждому URL: статус (`pending`, `in_progress`, `success`, `error`, `cancelled`), HTTP-статус, сообщение об ошибке, время начала/окончания и длительность.

### DELETE /api/jobs/:id

Отменяет задание: помечает его как `cancelled` и прекращает обработку не начатых URL.

## Логика проверки

- Для каждого URL выполняется HTTP HEAD-запрос (таймаут 10 секунд)
- Перед сохранением результата — искусственная задержка 0-10 секунд
- Не более 5 одновременных запросов на одно задание
- Несколько заданий обрабатываются параллельно
