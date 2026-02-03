# 🚀 Деплой на Vercel - Пошаговая инструкция

## Способ 1: Через GitHub (рекомендуется)

### Шаг 1: Подготовьте проект

```bash
# Убедитесь что вы в папке проекта
cd /path/to/onfy-skincare-bundles

# Инициализируйте Git (если еще не сделано)
git init

# Добавьте все файлы
git add .

# Создайте коммит
git commit -m "feat: working quiz with 6 PREMIUM bundles"
```

### Шаг 2: Создайте GitHub репозиторий

1. Зайдите на https://github.com
2. Нажмите "+" → "New repository"
3. Назовите репозиторий: `onfy-skincare-bundles`
4. Не добавляйте README, .gitignore (у вас уже есть)
5. Нажмите "Create repository"

### Шаг 3: Загрузите код на GitHub

```bash
# Подключите удаленный репозиторий
git remote add origin https://github.com/YOUR_USERNAME/onfy-skincare-bundles.git

# Переименуйте ветку в main (если нужно)
git branch -M main

# Загрузите код
git push -u origin main
```

### Шаг 4: Деплой на Vercel

1. **Зайдите на Vercel:**
   - Откройте https://vercel.com
   - Нажмите "Sign Up" или "Log In"
   - Войдите через GitHub

2. **Импортируйте проект:**
   - На главной странице нажмите "Add New..." → "Project"
   - Найдите репозиторий `onfy-skincare-bundles`
   - Нажмите "Import"

3. **Настройте проект:**
   - **Project Name:** onfy-skincare-bundles
   - **Framework Preset:** Next.js (определится автоматически)
   - **Root Directory:** ./ (оставьте как есть)
   - **Build Command:** `next build` (автоматически)
   - **Output Directory:** `.next` (автоматически)

4. **Environment Variables (опционально):**
   Если нужны email уведомления:
   - Нажмите "Environment Variables"
   - Добавьте:
     ```
     EMAIL_PROVIDER = resend
     RESEND_API_KEY = your_resend_key_here
     ADMIN_EMAIL = rubakhin@joom.com
     EMAIL_FROM = noreply@onfy.de
     ```

5. **Деплой:**
   - Нажмите "Deploy"
   - Подождите 2-3 минуты
   - ✅ Готово!

### Шаг 5: Получите ссылку

После деплоя вы получите:
- **Production URL:** https://onfy-skincare-bundles.vercel.app
- Можете настроить свой домен позже

---

## Способ 2: Через Vercel CLI (быстрее)

### Шаг 1: Установите Vercel CLI

```bash
npm install -g vercel
```

### Шаг 2: Логин

```bash
vercel login
```

Откроется браузер для авторизации через GitHub/Email.

### Шаг 3: Деплой

```bash
# В папке проекта
vercel

# Ответьте на вопросы:
# ? Set up and deploy? [Y/n] → Y
# ? Which scope? → выберите ваш аккаунт
# ? Link to existing project? [y/N] → N
# ? What's your project's name? → onfy-skincare-bundles
# ? In which directory is your code located? → ./ (Enter)
```

### Шаг 4: Production деплой

```bash
vercel --prod
```

✅ Готово! Через 2 минуты получите ссылку.

---

## Способ 3: Через Netlify

### Установка

```bash
npm install -g netlify-cli
netlify login
```

### Деплой

```bash
# Сначала соберите проект
npm run build

# Задеплойте
netlify deploy --prod
```

Netlify спросит:
- **Publish directory:** `.next` (для Next.js static)
- Или используйте `netlify-plugin-nextjs`

---

## 🔧 Troubleshooting

### Ошибка: "Module not found"
```bash
# Убедитесь что все зависимости установлены
npm install
```

### Ошибка: "Build failed"
```bash
# Проверьте локально
npm run build

# Если ошибки - исправьте их
# Потом повторите деплой
```

### Email не работает
- Email опционален для MVP
- Лиды сохраняются в `data/leads.jsonl`
- Для production настройте переменные окружения

---

## 📊 После деплоя

### Проверьте квиз:
1. Откройте `https://your-app.vercel.app/skincare`
2. Нажмите "Quiz starten"
3. Пройдите все вопросы
4. Проверьте результаты

### Мониторинг:
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Analytics:** встроена в Vercel
- **Logs:** доступны в реальном времени

### Обновления:
```bash
# Внесите изменения
git add .
git commit -m "fix: some update"
git push

# Vercel автоматически задеплоит новую версию
```

---

## 🎯 Кастомный домен (опционально)

### В Vercel:
1. Project Settings → Domains
2. Add Domain: `bundles.onfy.de`
3. Настройте DNS записи у вашего провайдера:
   ```
   CNAME bundles cname.vercel-dns.com
   ```

---

## ✅ Чек-лист деплоя

- [ ] Проект собирается локально: `npm run build`
- [ ] Git репозиторий создан
- [ ] Код загружен на GitHub
- [ ] Проект импортирован в Vercel
- [ ] Environment variables настроены (если нужны)
- [ ] Деплой завершен успешно
- [ ] Сайт открывается по ссылке
- [ ] Квиз работает на production
- [ ] Email настроен (опционально)

---

## 📞 Поддержка

**Vercel Docs:** https://vercel.com/docs  
**Next.js Deploy:** https://nextjs.org/docs/deployment  
**GitHub Help:** https://docs.github.com

---

## 💡 Совет

Для production рекомендую:
1. ✅ Используйте Vercel (идеально для Next.js)
2. ✅ Настройте кастомный домен
3. ✅ Включите Analytics
4. ✅ Настройте email уведомления
5. ✅ Добавьте мониторинг

**Время на деплой:** 5-10 минут  
**Стоимость:** FREE (Vercel Free Tier достаточно)

---

**Готово!** Ваш квиз будет доступен в интернете 🚀
