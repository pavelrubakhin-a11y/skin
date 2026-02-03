# 📘 GitHub для новичков - Пошаговая инструкция

## Шаг 1: Создание репозитория на GitHub (5 минут)

### 1.1 Откройте GitHub
- Перейдите на https://github.com
- Войдите в свой аккаунт (если нет - зарегистрируйтесь бесплатно)

### 1.2 Создайте новый репозиторий
1. Нажмите зеленую кнопку **"New"** (справа вверху, рядом с вашим аватаром)
   - ИЛИ перейдите на https://github.com/new

2. Заполните форму:
   - **Repository name:** `onfy-skincare-bundles`
   - **Description (опционально):** "Onfy skincare bundles landing page with quiz"
   - **Visibility:** выберите **Public** (чтобы деплой на Vercel был бесплатным)
   
3. **ВАЖНО!** НЕ ставьте галочки на:
   - ❌ Add a README file
   - ❌ Add .gitignore
   - ❌ Choose a license
   
   (Эти файлы уже есть в вашем проекте)

4. Нажмите зеленую кнопку **"Create repository"**

### 1.3 Скопируйте URL репозитория
После создания GitHub покажет страницу с инструкциями.  
Найдите и **скопируйте URL** вашего репозитория:
```
https://github.com/ВАШ_USERNAME/onfy-skincare-bundles.git
```

**Пример:** если ваш username `ivan`, то URL будет:
```
https://github.com/ivan/onfy-skincare-bundles.git
```

---

## Шаг 2: Установка и настройка Git (10 минут)

### 2.1 Проверьте, установлен ли Git

**Windows:**
1. Откройте **Command Prompt** (cmd) или **PowerShell**
2. Введите:
   ```bash
   git --version
   ```

**Mac:**
1. Откройте **Terminal** (Applications → Utilities → Terminal)
2. Введите:
   ```bash
   git --version
   ```

**Если Git установлен:** вы увидите версию (например, `git version 2.39.0`)  
**Если НЕ установлен:** переходите к шагу 2.2

### 2.2 Установка Git (если не установлен)

**Windows:**
1. Скачайте: https://git-scm.com/download/win
2. Запустите установщик
3. Везде нажимайте "Next" (настройки по умолчанию подходят)
4. Перезапустите терминал после установки

**Mac:**
1. Git установится автоматически при первом запросе
2. Или установите через Homebrew:
   ```bash
   brew install git
   ```

### 2.3 Настройте Git (один раз)

Откройте терминал и выполните:

```bash
git config --global user.name "Ваше Имя"
git config --global user.email "your.email@example.com"
```

**Пример:**
```bash
git config --global user.name "Ivan Petrov"
git config --global user.email "ivan.petrov@gmail.com"
```

**Используйте email от вашего GitHub аккаунта!**

---

## Шаг 3: Загрузка проекта на GitHub (5 минут)

### 3.1 Откройте терминал в папке проекта

**Windows (2 способа):**

**Способ 1:** через Проводник
1. Откройте папку с проектом в Проводнике
2. Щелкните правой кнопкой мыши на пустом месте
3. Выберите "Open in Terminal" (или "Git Bash Here" если установлен)

**Способ 2:** через cmd
1. Откройте Command Prompt
2. Используйте `cd` для перехода в папку:
   ```bash
   cd C:\Users\ВашеИмя\Desktop\onfy-project
   ```

**Mac:**
1. Откройте Finder
2. Перейдите в папку проекта
3. Правой кнопкой → Services → New Terminal at Folder
   - ИЛИ перетащите папку на иконку Terminal

### 3.2 Инициализируйте Git репозиторий

В терминале (в папке проекта) выполните по порядку:

```bash
git init
```

Вы увидите: `Initialized empty Git repository in ...`

### 3.3 Добавьте все файлы

```bash
git add .
```

**Точка (`.`) означает "все файлы"**

### 3.4 Создайте первый commit

```bash
git commit -m "Initial commit - TypeScript errors fixed, ready for production"
```

Вы увидите список добавленных файлов.

### 3.5 Переименуйте ветку в main

```bash
git branch -M main
```

### 3.6 Подключите удаленный репозиторий

**Замените ВАШ_USERNAME на ваш GitHub username:**

```bash
git remote add origin https://github.com/ВАШ_USERNAME/onfy-skincare-bundles.git
```

**Пример:**
```bash
git remote add origin https://github.com/ivan/onfy-skincare-bundles.git
```

### 3.7 Загрузите код на GitHub

```bash
git push -u origin main
```

**При первом запуске** вас попросят авторизоваться:

#### Windows:
- Откроется окно "Git Credential Manager"
- Войдите через GitHub (кнопка "Sign in with your browser")

#### Mac:
- Может попросить логин/пароль
- **Логин:** ваш GitHub username
- **Пароль:** НЕ пароль от аккаунта! Нужен Personal Access Token

---

## Шаг 4: Создание Personal Access Token (если нужно)

Если Git просит пароль и не принимает пароль от аккаунта:

### 4.1 Создайте токен на GitHub
1. Откройте: https://github.com/settings/tokens
2. Нажмите **"Generate new token"** → **"Generate new token (classic)"**
3. Дайте имя: `Onfy Skincare Deploy`
4. Выберите срок действия: **90 days** (или дольше)
5. Поставьте галочку на: **repo** (это даст доступ ко всем правам репозитория)
6. Прокрутите вниз и нажмите **"Generate token"**

### 4.2 Скопируйте токен
GitHub покажет токен вида:
```
ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**ВАЖНО:** Скопируйте его сейчас! Больше вы его не увидите.  
Сохраните в безопасном месте (например, в Notes или текстовом файле).

### 4.3 Используйте токен вместо пароля
При запросе пароля в терминале:
- **Username:** ваш GitHub username
- **Password:** вставьте токен (не пароль от аккаунта!)

---

## Шаг 5: Проверка - код на GitHub! ✅

1. Откройте ваш репозиторий на GitHub:
   ```
   https://github.com/ВАШ_USERNAME/onfy-skincare-bundles
   ```

2. Вы должны увидеть все файлы проекта:
   - ✅ `app/`
   - ✅ `components/`
   - ✅ `data/`
   - ✅ `README.md`
   - ✅ `package.json`
   - и т.д.

**Если видите файлы - ВСЁ ГОТОВО!** 🎉

---

## Шаг 6: Деплой на Vercel (5 минут)

### 6.1 Создайте аккаунт на Vercel
1. Перейдите на https://vercel.com
2. Нажмите **"Sign Up"**
3. Выберите **"Continue with GitHub"**
4. Авторизуйтесь через GitHub
5. Разрешите Vercel доступ к вашим репозиториям

### 6.2 Импортируйте проект
1. В Vercel dashboard нажмите **"Add New..."** → **"Project"**
2. Найдите репозиторий `onfy-skincare-bundles` в списке
3. Нажмите **"Import"**

### 6.3 Настройте проект
1. **Project Name:** оставьте `onfy-skincare-bundles`
2. **Framework Preset:** Next.js (должно определиться автоматически)
3. **Root Directory:** `.` (оставьте как есть)
4. **Build Command:** `npm run build` (заполнится автоматически)
5. **Output Directory:** `.next` (заполнится автоматически)

**Environment Variables (опционально, можно пропустить):**
Если хотите настроить email - добавьте:
- `EMAIL_PROVIDER` = `resend`
- `RESEND_API_KEY` = `ваш_ключ`
- `ADMIN_EMAIL` = `rubakhin@joom.com`

### 6.4 Деплой!
1. Нажмите большую синюю кнопку **"Deploy"**
2. Подождите 2-3 минуты (Vercel покажет прогресс)
3. После завершения увидите: **"Congratulations! 🎉"**

### 6.5 Откройте сайт
Vercel покажет ссылку вида:
```
https://onfy-skincare-bundles.vercel.app
```

Откройте страницу квиза:
```
https://onfy-skincare-bundles.vercel.app/skincare
```

---

## 🎉 Готово! Сайт в интернете!

Теперь ваш сайт доступен всем по ссылке.

### Как обновить сайт после изменений:

В терминале в папке проекта:

```bash
# 1. Добавьте изменения
git add .

# 2. Создайте commit с описанием
git commit -m "Описание изменений"

# 3. Загрузите на GitHub
git push
```

**Vercel автоматически обновит сайт через 1-2 минуты!**

---

## 🆘 Частые проблемы

### "git: command not found"
**Решение:** Установите Git (см. Шаг 2.2)

### "Permission denied (publickey)"
**Решение:** Создайте Personal Access Token (см. Шаг 4)

### "Repository not found"
**Решение:** Проверьте URL репозитория - он должен совпадать с вашим username

### "Build failed" на Vercel
**Решение:** 
1. Проверьте логи в Vercel dashboard
2. Локально выполните `npm run build` - должно пройти без ошибок
3. Убедитесь, что все файлы загружены на GitHub

### Vercel не видит мой репозиторий
**Решение:**
1. Vercel → Settings → Git
2. "Reconnect" GitHub
3. Разрешите доступ ко всем репозиториям

---

## ✅ Контрольный список успеха

- [x] Git установлен и настроен
- [x] Репозиторий создан на GitHub
- [x] Код загружен на GitHub (видны все файлы)
- [x] Vercel подключен к GitHub
- [x] Проект задеплоен на Vercel
- [x] Сайт доступен по ссылке
- [x] Квиз работает (тестируем `/skincare`)

---

## 🎯 Ваши ссылки:

**GitHub репозиторий:**
```
https://github.com/ВАШ_USERNAME/onfy-skincare-bundles
```

**Vercel проект:**
```
https://vercel.com/ВАШ_USERNAME/onfy-skincare-bundles
```

**Живой сайт:**
```
https://onfy-skincare-bundles.vercel.app/skincare
```

---

**Поздравляю! Ваш сайт в продакшене!** 🚀

Если нужна помощь - пишите в Issues на GitHub или в комментариях к проекту.
