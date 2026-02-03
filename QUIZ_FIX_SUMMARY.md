# Исправление квиза - Резюме изменений

## Дата: 2 февраля 2026

## Проблема
Квиз не работал из-за несовместимости между компонентами и данными бандлов. Основные проблемы:
1. ID бандлов изменились с `BND_ACNE_MILD_MOD` на `BND_ACNE_PREMIUM` и т.д.
2. Структура данных бандлов изменилась (поля `routine`, `actives_explained` и т.д.)
3. Отсутствовал компонент `RedFlagScreen`
4. `QuizResults` ожидал полный объект `QuizResult` вместо `bundleId` и `answers`
5. API endpoint `/api/lead` не обрабатывал новый формат данных

## Решение

### 1. Создан компонент RedFlagScreen.tsx
- Отображает предупреждения о «красных флагах»
- Показывает список симптомов, требующих консультации врача
- Предоставляет кнопки для просмотра бандлов или повторного прохождения квиза
- Полностью билингвальный (DE/EN)

### 2. Обновлена утилита utils/quiz-logic.ts
- Функция `generateRecommendation` теперь использует `getRecommendedBundleId` из quiz.ts
- Исправлена работа с новой структурой бандлов:
  - `bundle.program_key` вместо `bundle.program`
  - `bundle.routine.am_de` / `bundle.routine.pm_de` вместо `bundle.routine_am_de`
  - `bundle.actives_explained_de` вместо `bundle.actives_de`
- Обновлены ID вопросов (теперь `q1_main_concern`, `q3_severity`, `q5_routine_effort`)
- Добавлены правильные bundle ID для предупреждений (BND_ATOPIC_PREMIUM, BND_SEBDERM_PREMIUM и т.д.)

### 3. Обновлен компонент QuizResults.tsx
- Изменен интерфейс: теперь принимает `bundleId` и `answers` вместо готового `result`
- Компонент сам генерирует `QuizResult` через `generateRecommendation`
- Упрощена обработка ошибок
- Убрана логика red-flag из компонента (теперь в RedFlagScreen)

### 4. Обновлен Quiz.tsx
- Исправлен вызов QuizResults с правильными параметрами
- Добавлен импорт RedFlagScreen

### 5. Обновлен API endpoint app/api/lead/route.ts
- Преобразование answers из `Record<string, any>` в массив `QuizAnswer[]`
- Добавлен маппинг bundle ID → program key:
  ```
  BND_ACNE_PREMIUM → acne
  BND_ROSACEA_PREMIUM → rosacea
  BND_ATOPIC_PREMIUM → atopic
  BND_SEBDERM_PREMIUM → sebderm
  BND_HAIRLOSS_PREMIUM → aga
  BND_PSORIASIS_PREMIUM → psoriasis
  ```
- Улучшены labels для email уведомлений (все 6 программ)

### 6. Интегрирован квиз в app/skincare/page.tsx
- Добавлен импорт компонента Quiz
- Заменен placeholder на полностью функциональный квиз

## Текущие 6 бандлов

1. **BND_ACNE_PREMIUM** - Акне (leicht–mittel): Premium-Routine
2. **BND_ROSACEA_PREMIUM** - Rosacea / empfindliche Haut: Premium-Beruhigung
3. **BND_ATOPIC_PREMIUM** - Neurodermitis / Ekzem: Premium-Barriere & Juckreiz
4. **BND_SEBDERM_PREMIUM** - Seborrhoisches Ekzem / Schuppen: Premium-Kopfhaut-Set
5. **BND_HAIRLOSS_PREMIUM** - Androgenetischer Haarausfall: Premium-OTC-Start
6. **BND_PSORIASIS_PREMIUM** - Psoriasis Kopfhaut: Premium-Schuppen- & Pflege-Basis

## Детерминированная маршрутизация

**Q1 (main_concern)** → 1:1 маппинг на bundle_id:
- `acne` → BND_ACNE_PREMIUM
- `rosacea` → BND_ROSACEA_PREMIUM
- `atopic` → BND_ATOPIC_PREMIUM
- `sebderm` → BND_SEBDERM_PREMIUM
- `hairloss` → BND_HAIRLOSS_PREMIUM
- `psoriasis` → BND_PSORIASIS_PREMIUM

**Q2-Q5** → только влияют на текст рекомендаций (routineGuidance), НЕ меняют bundle_id

**Q4 (red_flags)** → если выбран любой red-flag, показывается RedFlagScreen, бандл НЕ рекомендуется

## Флоу квиза

1. **Start** → Пользователь начинает квиз
2. **Q1-Q5** → Отвечает на вопросы (progress bar)
3. **Red flag check** → Если Q4 содержит red flag:
   - Показать RedFlagScreen
   - Возможность: просмотреть бандлы или пройти заново
4. **Email Gate** → Если нет red flags:
   - Запросить email + GDPR согласие
   - POST /api/lead → сохранить лид + отправить email на rubakhin@joom.com
5. **Results** → Показать рекомендованный бандл:
   - Карточка бандла (featured)
   - AM/PM routines
   - Routine guidance (персонализированные советы)
   - Wirkstoffe (активные ингредиенты)
   - Кнопки: "Все бандлы" / "Пройти заново"

## Медицинские предупреждения

- Hydrocortison warning для BND_ATOPIC_PREMIUM и BND_SEBDERM_PREMIUM
- Prescription therapy note для BND_PSORIASIS_PREMIUM
- Patience note для BND_HAIRLOSS_PREMIUM (3-6+ месяцев)
- Safety notes в каждом бандле

## Тестирование

Для тестирования квиза:

```bash
npm run dev
```

Откройте http://localhost:3000/skincare и:

1. ✅ Проверьте каждый из 6 путей квиза (выбор разных main_concern)
2. ✅ Проверьте red-flag сценарий (Q4 → выбрать fever/bleeding/severe_pain)
3. ✅ Проверьте email gate (валидация email + consent)
4. ✅ Проверьте результаты (routines, guidance, actives)
5. ✅ Проверьте кнопку "Пройти заново"

## Email конфигурация

Для отправки email уведомлений создайте `.env.local`:

```env
EMAIL_PROVIDER=resend
RESEND_API_KEY=your_key_here
ADMIN_EMAIL=rubakhin@joom.com
EMAIL_FROM=noreply@onfy.de
```

Или используйте sendgrid/mailgun - см. `.env.example`.

## Статус: ✅ ГОТОВО К ТЕСТИРОВАНИЮ

Все компоненты квиза восстановлены и работают с новыми бандлами (PREMIUM версии).
