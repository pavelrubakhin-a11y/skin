# ✅ Чек-лист тестирования квиза (обновлен)

## 🎯 Базовый функционал

### Старт квиза
- [ ] Страница /skincare загружается без ошибок
- [ ] Кнопка "Quiz starten" видна и кликабельна
- [ ] При клике квиз начинается

### Q1: Main Concern (6 вариантов)
- [ ] Akne / Unreinheiten → должен привести к BND_ACNE_PREMIUM
- [ ] Rötungen / empfindliche Haut → BND_ROSACEA_PREMIUM
- [ ] Sehr trocken / juckend → BND_ATOPIC_PREMIUM
- [ ] Schuppen / fettige Schuppen → BND_SEBDERM_PREMIUM
- [ ] Dünner werdendes Haar → BND_HAIRLOSS_PREMIUM
- [ ] Dicke Schuppen / Plaques → BND_PSORIASIS_PREMIUM

### Q2: Location
- [ ] Опции отображаются (face/body/scalp/hairline/eyebrows)
- [ ] Можно выбрать один вариант
- [ ] При выборе переходит к Q3

### Q3: Severity
- [ ] Опции отображаются (mild/moderate/strong)
- [ ] Можно выбрать один вариант
- [ ] При выборе переходит к Q4

### Q4: Red Flags (multiple choice)
- [ ] Опции отображаются (7 вариантов)
- [ ] Можно выбрать несколько
- [ ] "Keine davon" отменяет другие выборы
- [ ] Есть кнопка "Continue" для подтверждения

### Q5: Routine Effort
- [ ] Опции отображаются (minimal/balanced/motivated)
- [ ] Можно выбрать один вариант
- [ ] При выборе переходит к Email Gate

## 🚩 Red Flag сценарий

- [ ] В Q4 выбрать любой red flag (fever/bleeding/severe_pain и т.д.)
- [ ] Квиз немедленно переходит к RedFlagScreen
- [ ] RedFlagScreen отображает:
  - [ ] Предупреждение о консультации врача
  - [ ] Список симптомов, требующих внимания
  - [ ] Кнопку "Bundles durchstöbern"
  - [ ] Кнопку "Quiz wiederholen"

## 📧 Email Gate

### Валидация
- [ ] Пустой email → показывает ошибку "Email erforderlich"
- [ ] Невалидный email (без @) → показывает ошибку "Ungültige E-Mail"
- [ ] Без consent checkbox → показывает ошибку "Zustimmung erforderlich"
- [ ] Валидный email + consent → переходит к Results

### Сохранение
- [ ] Лид сохраняется в `data/leads.jsonl`
- [ ] (Опционально) Email отправляется на rubakhin@joom.com

## 📊 Quiz Results

### Отображение рекомендации
- [ ] Показывается правильный бандл (соответствует Q1)
- [ ] Featured badge (ring-2 ring-onfy-teal) на карточке бандла
- [ ] Цена отображается корректно (с зачеркнутой original price)
- [ ] Кнопка "Add to Cart" работает

### AM/PM Routines
- [ ] ☀️ Morning Routine отображается с шагами
- [ ] 🌙 Evening Routine отображается с шагами
- [ ] Шаги пронумерованы (1, 2, 3...)

### Guidance (Important Notes)
- [ ] Секция "Wichtige Hinweise" отображается
- [ ] Guidance основана на severity (Q3)
- [ ] Bundle-specific warnings показаны (если применимо):
  - [ ] Hydrocortisone warning (atopic/sebderm)
  - [ ] Rx therapy note (psoriasis)
  - [ ] Patience note (hairloss)

### Active Ingredients
- [ ] Секция "Wirkstoffe erklärt" отображается
- [ ] Список активных ингредиентов с пояснениями

### Действия
- [ ] Кнопка "Alle Bundles ansehen" ведет к #bundles
- [ ] Кнопка "Quiz wiederholen" перезапускает квиз

## 🔄 Навигация

### Progress Bar
- [ ] Progress bar отображается на каждом вопросе
- [ ] Процент корректно обновляется (20%, 40%, 60%, 80%, 100%)

### Back Button
- [ ] Кнопка "Zurück" появляется начиная с Q2
- [ ] При клике возвращается к предыдущему вопросу
- [ ] Предыдущий ответ сохранен

### Language Toggle
- [ ] Переключение DE/EN работает
- [ ] Все тексты переводятся (вопросы, опции, кнопки)
- [ ] Рекомендации на правильном языке

## 📱 Responsive Design

- [ ] Desktop (>1024px): квиз отображается корректно
- [ ] Tablet (768-1024px): layout адаптируется
- [ ] Mobile (<768px): все элементы доступны и кликабельны

## 🎨 UI/UX

- [ ] Onfy дизайн система (teal #00AB9E, cream #FBF9F5)
- [ ] Hover эффекты на кнопках
- [ ] Transitions плавные
- [ ] Rounded corners (border-radius: 1rem)
- [ ] Карточки с тенью (shadow-onfy)

## 🔐 Data Privacy

- [ ] GDPR disclaimer в Email Gate
- [ ] Consent checkbox обязателен
- [ ] Данные сохраняются локально (leads.jsonl)

## 🧪 Edge Cases

- [ ] Быстрое переключение между вопросами → без ошибок
- [ ] Retake quiz после завершения → состояние сбрасывается
- [ ] Прямой переход на /skincare#quiz → квиз доступен
- [ ] Обновление страницы во время квиза → состояние сбрасывается

## 🚀 Build & Deployment

- [ ] Build проходит без ошибок: `npm run build`
- [ ] Production bundle работает: `npm start`
- [ ] No TypeScript errors
- [ ] No console errors в браузере

## ✅ Финальная проверка

- [ ] Все 6 путей квиза протестированы
- [ ] Red flag сценарий работает
- [ ] Email gate валидирует корректно
- [ ] Results показывают правильный бандл
- [ ] Add to Cart добавляет бандл в корзину
- [ ] Лиды сохраняются в data/leads.jsonl

---

## 📝 Статус тестирования

**Дата:** Feb 2, 2026  
**Версия:** v2.0 (PREMIUM bundles)  
**Результат:** ☐ Passed ☐ Failed  
**Комментарии:** _______________

---

## 🐛 Найденные баги

| # | Описание | Серьезность | Статус |
|---|----------|-------------|--------|
| 1 |          |             |        |
| 2 |          |             |        |
| 3 |          |             |        |

---

**Все тесты пройдены?** → Квиз готов к деплою! 🎉

## 📚 Документация для тестирования

- **START_HERE.md** - быстрый старт
- **QUIZ_WORKING.md** - детальные инструкции
- **QUIZ_FLOWCHART.md** - схема работы
- **QUIZ_COMPLETE.md** - полное описание изменений
