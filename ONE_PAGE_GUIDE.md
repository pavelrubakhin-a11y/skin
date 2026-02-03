# ⚡ Памятка на одну страницу

## ✅ Статус: Готов к деплою!

---

## 🚀 Выложить в интернет (выберите способ):

### Способ A: Самый быстрый (3 мин)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Способ B: Через GitHub (10 мин)

**1. На github.com:**
- "+" → New repository
- Название: `onfy-skincare-bundles`
- Public → Create

**2. В терминале:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin URL_ВАШЕГО_РЕПОЗИТОРИЯ
git push -u origin main
```

**3. На vercel.com:**
- Sign Up with GitHub
- Import repository
- Deploy

---

## 🆘 Проблемы?

**Git не установлен:**
- Windows: https://git-scm.com/download/win
- Mac: `git --version` (установится сам)

**Нужен токен вместо пароля:**
- GitHub → Settings → Developer settings
- Personal tokens → Generate → галочка "repo"

**Build failed:**
```bash
npm run build  # проверьте локально
```

---

## 📚 Документация:

- **[QUICK_FIX_GUIDE.md](QUICK_FIX_GUIDE.md)** - что делать сейчас
- **[COMPLETE_GUIDE.md](COMPLETE_GUIDE.md)** - полная инструкция
- **Предыдущее сообщение** - GitHub для новичков

---

## ✅ Результат:

После деплоя → ссылка `https://your-app.vercel.app/skincare`

**Бесплатно, доступно всем, работает 24/7!** 🎉
