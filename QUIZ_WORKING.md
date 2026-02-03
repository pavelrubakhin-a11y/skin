# 🎯 Квиз исправлен! Инструкция по запуску

## ✅ Что было сделано

Квиз полностью восстановлен и работает с 6 PREMIUM бандлами:
1. BND_ACNE_PREMIUM
2. BND_ROSACEA_PREMIUM
3. BND_ATOPIC_PREMIUM
4. BND_SEBDERM_PREMIUM
5. BND_HAIRLOSS_PREMIUM
6. BND_PSORIASIS_PREMIUM

## 🚀 Как запустить локально

### 1. Установите зависимости
```bash
npm install
```

### 2. (Опционально) Настройте email уведомления
Создайте файл `.env.local` в корне проекта:
```env
EMAIL_PROVIDER=resend
RESEND_API_KEY=your_resend_api_key
ADMIN_EMAIL=rubakhin@joom.com
EMAIL_FROM=noreply@onfy.de
```

> **Примечание:** Email не обязателен для локальной разработки. Лиды будут сохраняться в `data/leads.jsonl`.

### 3. Запустите dev сервер
```bash
npm run dev
```

### 4. Откройте браузер
Перейдите на: **http://localhost:3000/skincare**

## 🧪 Тестирование квиза

### Базовый флоу (без red flags)

1. Нажмите "Quiz starten"
2. **Q1:** Выберите любую из 6 проблем:
   - Akne / Unreinheiten → BND_ACNE_PREMIUM
   - Rötungen / empfindliche Haut → BND_ROSACEA_PREMIUM
   - Sehr trocken / juckend → BND_ATOPIC_PREMIUM
   - Schuppen / fettige Schuppen → BND_SEBDERM_PREMIUM
   - Dünner werdendes Haar → BND_HAIRLOSS_PREMIUM
   - Dicke Schuppen / Plaques → BND_PSORIASIS_PREMIUM
3. **Q2:** Выберите локацию (не влияет на бандл)
4. **Q3:** Выберите severity (влияет на guidance)
5. **Q4:** Выберите "Keine davon" (без red flags)
6. **Q5:** Выберите routine effort
7. **Email Gate:** Введите email + поставьте галочку consent
8. **Results:** Проверьте:
   - ✅ Правильный бандл показан
   - ✅ AM/PM routines отображаются
   - ✅ Guidance показывает персональные советы
   - ✅ Wirkstoffe перечислены

### Red Flag сценарий

1. Начните квиз
2. Выберите любую проблему в Q1
3. Выберите локацию в Q2
4. Выберите severity в Q3
5. **Q4:** Выберите любой red flag:
   - Fieber oder Krankheitsgefühl
   - Blutende/nässende/eitrige Stellen
   - Starke Schmerzen
   - Augenbeteiligung
   - Rapide Verschlechterung
   - Plötzlicher kreisrunder Haarausfall
6. Проверьте, что показывается **RedFlagScreen** с:
   - ⚠️ Предупреждение о консультации врача
   - Список симптомов
   - Кнопки "Bundles durchstöbern" и "Quiz wiederholen"

### Email Gate валидация

Проверьте:
- ❌ Пустой email → ошибка
- ❌ Невалидный email → ошибка
- ❌ Без consent → ошибка
- ✅ Валидный email + consent → переход к результатам

## 📊 Проверка лидов

Лиды сохраняются в `data/leads.jsonl` (создается автоматически).

Пример лида:
```json
{
  "email": "user@example.com",
  "language": "de",
  "timestamp": 1738454400000,
  "quizAnswers": [
    {"questionId": "q1_main_concern", "value": "acne"},
    {"questionId": "q2_location", "value": "face"},
    {"questionId": "q3_severity", "value": "moderate"},
    {"questionId": "q4_red_flags", "value": ["none"]},
    {"questionId": "q5_routine_effort", "value": "balanced"}
  ],
  "recommendedProgram": "acne",
  "recommendedBundleId": "BND_ACNE_PREMIUM",
  "consent": true
}
```

## 🔧 Возможные проблемы

### Проблема: Quiz не отображается на странице
**Решение:** Проверьте, что в `app/skincare/page.tsx` импортирован компонент `Quiz`:
```tsx
import Quiz from '@/components/Quiz';
```

### Проблема: Ошибка "Bundle not found"
**Решение:** Проверьте, что все 6 бандлов присутствуют в `data/bundles.ts` с правильными ID (BND_*_PREMIUM).

### Проблема: Email не отправляется
**Решение:** Это нормально для локальной разработки. Лиды сохраняются в файл. Для настройки email см. секцию "Настройка email" в `.env.example`.

## 📝 Детали реализации

### Детерминированная маршрутизация
- Q1 определяет bundle_id (1:1 mapping)
- Q2-Q5 влияют только на guidance, НЕ меняют bundle
- Q4 может активировать red flag сценарий

### Файлы, которые были изменены
1. `components/RedFlagScreen.tsx` - СОЗДАН
2. `components/QuizResults.tsx` - ОБНОВЛЁН
3. `components/Quiz.tsx` - ОБНОВЛЁН
4. `utils/quiz-logic.ts` - ОБНОВЛЁН
5. `app/api/lead/route.ts` - ОБНОВЛЁН
6. `app/skincare/page.tsx` - ОБНОВЛЁН

### Дополнительная документация
- `QUIZ_FIX_SUMMARY.md` - полное описание изменений
- `README.md` - общая документация проекта
- `QUICKSTART.md` - быстрый старт

## ✅ Чек-лист готовности

- [x] Все 6 бандлов определены в data/bundles.ts
- [x] Quiz компонент интегрирован в /skincare
- [x] RedFlagScreen создан и работает
- [x] QuizResults использует generateRecommendation
- [x] EmailGate валидирует и сохраняет лиды
- [x] API /api/lead обрабатывает новый формат
- [x] Билингвальность (DE/EN) работает
- [x] Медицинские warnings добавлены

## 🎉 Готово!

Квиз полностью функционален и готов к тестированию. Все изменения совместимы с существующим кодом.

Для вопросов см. `QUIZ_FIX_SUMMARY.md` или обратитесь к команде разработки.
