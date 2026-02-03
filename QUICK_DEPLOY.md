# ⚡ Быстрый деплой за 3 минуты

## Вариант 1: Vercel CLI (САМЫЙ БЫСТРЫЙ)

```bash
# 1. Установите Vercel CLI
npm install -g vercel

# 2. Логин
vercel login

# 3. Деплой
vercel

# 4. Production
vercel --prod
```

✅ Готово! Получите ссылку типа: `https://onfy-skincare-bundles.vercel.app`

---

## Вариант 2: Через GitHub + Vercel

```bash
# 1. Создайте Git репозиторий
git init
git add .
git commit -m "Initial commit"

# 2. Загрузите на GitHub
# Создайте репозиторий на https://github.com/new
git remote add origin https://github.com/YOUR_USERNAME/onfy-skincare.git
git push -u origin main

# 3. Зайдите на Vercel
# https://vercel.com → Import Project → Выберите репозиторий
```

✅ Через 2-3 минуты сайт будет онлайн!

---

## Вариант 3: Netlify

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

---

## 🔑 Environment Variables (если нужен email)

В Vercel Dashboard → Settings → Environment Variables:

```
EMAIL_PROVIDER=resend
RESEND_API_KEY=your_key
ADMIN_EMAIL=rubakhin@joom.com
```

---

## ✅ Проверка

После деплоя откройте:
- `https://your-app.vercel.app/skincare`
- Нажмите "Quiz starten"
- Пройдите квиз
- Проверьте результаты

---

## 🆘 Проблемы?

См. **DEPLOY_GUIDE.md** для детальной инструкции.

---

**Рекомендую:** Vercel CLI - быстро, просто, бесплатно!
