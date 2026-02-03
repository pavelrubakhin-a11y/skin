# ✅ Квиз работает! Быстрый старт

## Что было исправлено

Квиз был полностью восстановлен и теперь детерминированно маршрутизирует пользователей на один из 6 PREMIUM бандлов.

### ✅ Исправлено:
- Создан компонент RedFlagScreen для обработки red flags
- Обновлена логика quiz-logic.ts для работы с новыми бандлами  
- Исправлен QuizResults - теперь принимает bundleId + answers
- Обновлен API /api/lead для правильной обработки данных
- Интегрирован Quiz в страницу /skincare

## 🚀 Запуск за 30 секунд

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev сервер
npm run dev

# 3. Открыть браузер
# http://localhost:3000/skincare
```

## 🧪 Быстрый тест

1. Нажмите "Quiz starten"
2. Выберите "Akne / Unreinheiten" (Q1)
3. Ответьте на Q2-Q5, выбирая "Keine davon" в Q4
4. Введите email: `test@example.com` + поставьте ✓
5. Проверьте результат - должен показаться BND_ACNE_PREMIUM

### Тест Red Flag:
В Q4 выберите "Fieber" → должен показаться RedFlagScreen

## 📦 Бандлы

| ID | Название | Цена |
|----|----------|------|
| BND_ACNE_PREMIUM | Akne | €86.17 |
| BND_ROSACEA_PREMIUM | Rosacea | €60.25 |
| BND_ATOPIC_PREMIUM | Neurodermitis | €71.82 |
| BND_SEBDERM_PREMIUM | Schuppen | €70.32 |
| BND_HAIRLOSS_PREMIUM | Haarausfall | €83.44 |
| BND_PSORIASIS_PREMIUM | Psoriasis | €72.61 |

## 🎯 Маршрутизация

Q1 (main_concern) → 1:1 маппинг на bundle_id  
Q2-Q5 → влияют только на guidance текст  
Q4 red flags → показывает RedFlagScreen

## 📧 Email (опционально)

Для локальной работы НЕ обязателен. Лиды сохраняются в `data/leads.jsonl`.

Если нужны email, создайте `.env.local`:
```env
EMAIL_PROVIDER=resend
RESEND_API_KEY=your_key
ADMIN_EMAIL=rubakhin@joom.com
```

## 📚 Документация

- **QUIZ_COMPLETE.md** - полное описание всех изменений
- **QUIZ_FLOWCHART.md** - визуальная схема работы квиза
- **QUIZ_WORKING.md** - детальные инструкции по тестированию
- **README.md** - основная документация проекта

## ✅ Статус

**РАБОТАЕТ** - квиз полностью функционален и готов к использованию!

---

**Вопросы?** См. детальную документацию в QUIZ_COMPLETE.md
