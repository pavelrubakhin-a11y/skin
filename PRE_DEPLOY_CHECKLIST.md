# Pre-Deploy Checklist ✅

## 1. TypeScript проверка
```bash
npx tsc --noEmit
```
**Ожидаемый результат:** Нет ошибок

---

## 2. Build проверка
```bash
npm run build
```
**Ожидаемый результат:** Build завершается успешно без ошибок

---

## 3. Проверка данных

### Все 6 бандлов присутствуют:
- ✅ BND_ACNE_PREMIUM
- ✅ BND_ROSACEA_PREMIUM  
- ✅ BND_ATOPIC_PREMIUM
- ✅ BND_SEBDERM_PREMIUM
- ✅ BND_HAIRLOSS_PREMIUM
- ✅ BND_PSORIASIS_PREMIUM

### Все поля типов соответствуют:
- ✅ `program: Program` (не program_key)
- ✅ `duration_weeks: number` (не string)
- ✅ `full_program_weeks: number` (не string)
- ✅ `tier: 'starter' | 'standard' | 'intensive'`

---

## 4. API endpoints проверены

- ✅ `/api/lead` - использует правильные Program значения
- ✅ `/api/admin/summary` - использует все 6 программ (включая hairloss)
- ✅ `/api/order` - совместим с типами

---

## 5. Компоненты обновлены

- ✅ `components/BundleCard.tsx` - duration_weeks.toString()
- ✅ `components/Quiz.tsx` - использует правильные bundle IDs
- ✅ `components/QuizResults.tsx` - совместим с типами
- ✅ `utils/quiz-logic.ts` - использует bundle.program

---

## 6. Аналитика согласована

- ✅ `app/admin/analytics/page.tsx` - отображает все 6 программ
- ✅ Program breakdown: acne, rosacea, atopic, sebderm, hairloss, psoriasis

---

## 7. Git готовность

```bash
git status          # Проверить изменения
git add .           # Добавить все
git commit -m "fix: TypeScript errors resolved - ready for deploy"
git push            # Отправить на GitHub
```

---

## 8. Vercel готовность

### Переменные окружения (опционально):
```
EMAIL_PROVIDER=resend
RESEND_API_KEY=your_key_here
ADMIN_EMAIL=rubakhin@joom.com
EMAIL_FROM=noreply@onfy.de
```

---

## После деплоя - тестирование:

### Тест 1: Квиз
- Открыть `/skincare`
- Запустить квиз
- Выбрать каждую из 6 опций в Q1
- Проверить, что рекомендуется правильный бандл

### Тест 2: Bundle Cards
- Все 6 карточек отображаются
- Цены корректны (со скидкой 3%)
- Duration отображается правильно

### Тест 3: Lead Capture
- Заполнить email
- Проверить consent checkbox
- Отправить форму
- Проверить email на rubakhin@joom.com

### Тест 4: Admin Analytics
- Открыть `/admin/analytics`
- Проверить Program Breakdown показывает все 6 программ
- Метрики отображаются корректно

---

## Все готово! ✅

Если все пункты пройдены успешно - можно деплоить!

**Быстрый деплой:**
```bash
vercel --prod
```

**Или через GitHub:** push на main → автоматический деплой на Vercel
