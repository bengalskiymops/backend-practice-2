# Backend Практика 2 — HTTP-сервер на встроенном модуле Node.js

Практическая работа №2 по дисциплине «Backend ч. 1». Тема: создание HTTP-сервера без фреймворков — на встроенных модулях `http`, `fs` и `process`.

## Состав работы

| Файл / папка | Что содержит |
| --- | --- |
| `lesson01-practice/server.js` | HTTP-сервер на модуле `http` с маршрутами `GET /`, `GET /about`, `GET /api/time`, `GET /api/books`, `POST /api/echo` и обработкой 404 |
| `lesson01-practice/info.js` | Скрипт вывода информации о среде Node.js (версия, дата, ОС) |
| `lesson01-practice/package.json` | Описание проекта и скрипт запуска `npm start` |
| `Lesson01 - My Server.postman_collection.json` | Postman-коллекция с запросами для проверки сервера |
| `Lesson 1.postman_collection.json` | Postman-коллекция урока |

## Запуск

```bash
cd lesson01-practice
npm install   # зависимостей нет, но команда безопасна
npm start     # или: node server.js
```

Сервер поднимается на `http://localhost:3000`.

## Маршруты

| Метод | Адрес | Ответ |
| --- | --- | --- |
| GET | `/` | Текст «Сервер работает» (200) |
| GET | `/about` | JSON с именем, группой и названием курса (200) |
| GET | `/api/time` | JSON с текущей датой и временем в ISO-формате (200) |
| GET | `/api/books` | JSON-массив из 4 книг (200) |
| POST | `/api/echo` | Возвращает присланный JSON (`received`) (200); при битом JSON — ошибка 400 |
| любой | другой путь | JSON-ошибка 404 |

## Тестирование

Импортируйте коллекцию `Lesson01 - My Server.postman_collection.json` в Postman и выполните запросы по очереди. Каждый входящий запрос логируется в консоль сервера: метод и путь.
