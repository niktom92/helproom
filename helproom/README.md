# HelpRoom – Платформа для психологов

Мультиязычная платформа (RU/EN/ES/PT) для записи к психологам.

## Возможности
- Лендинг с переключателем языков
- Регистрация и вход (Supabase + JWT)
- Защищённый дашборд
- Мультиязычные тексты (next-intl)

## Запуск
```bash
npm install
npm run dev
```

## Переменные окружения
Скопируйте `.env.example` в `.env` и заполните ключи.

## Миграции
SQL-скрипт для Supabase находится в `supabase/migrations/001_initial.sql`.

## Технологии
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- next-intl
- Supabase
