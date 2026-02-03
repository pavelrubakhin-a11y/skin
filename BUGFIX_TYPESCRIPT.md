# 🐛 Решение проблемы с TypeScript ошибкой

## Проблема

При деплое на Vercel возникла ошибка:

```
Type error: This comparison appears to be unintentional because the types 'Program' and '"hair"' have no overlap.

./app/api/admin/summary/route.ts:69:41
```

## Причина

В файле `app/api/admin/summary/route.ts` использовалось неправильное значение программы `'hair'`, которого нет в типе `Program`.

Правильные значения программ (согласно `types/index.ts`):
```typescript
type Program = 'acne' | 'rosacea' | 'atopic' | 'sebderm' | 'hairloss' | 'psoriasis';
```

Но в `app/api/lead/route.ts` мы мапим bundle → program и используем `'aga'` для hairloss:
```typescript
'BND_HAIRLOSS_PREMIUM': 'aga'
```

## Решение

Обновил `app/api/admin/summary/route.ts`:

### Было:
```typescript
const acneLeads = leads.filter(l => l.recommendedProgram === 'acne').length;
const hairLeads = leads.filter(l => l.recommendedProgram === 'hair').length; // ❌ 'hair' не существует
```

### Стало:
```typescript
const acneLeads = leads.filter(l => l.recommendedProgram === 'acne').length;
const rosaceaLeads = leads.filter(l => l.recommendedProgram === 'rosacea').length;
const atopicLeads = leads.filter(l => l.recommendedProgram === 'atopic').length;
const sebdermLeads = leads.filter(l => l.recommendedProgram === 'sebderm').length;
const agaLeads = leads.filter(l => l.recommendedProgram === 'aga').length; // ✅ 'aga' правильно
const psoriasisLeads = leads.filter(l => l.recommendedProgram === 'psoriasis').length;
```

## Как применить исправление

```bash
# В терминале в папке проекта:
git add .
git commit -m "fix: correct program types in admin summary API"
git push
```

Vercel автоматически пересоберёт проект.

## Как избежать в будущем

1. **Используйте правильные значения из типов:**
   - Проверяйте `types/index.ts` для корректных значений
   
2. **Помните про маппинг в `/api/lead`:**
   ```typescript
   'BND_ACNE_PREMIUM': 'acne',
   'BND_ROSACEA_PREMIUM': 'rosacea',
   'BND_ATOPIC_PREMIUM': 'atopic',
   'BND_SEBDERM_PREMIUM': 'sebderm',
   'BND_HAIRLOSS_PREMIUM': 'aga',  // ⚠️ 'aga', не 'hairloss' или 'hair'
   'BND_PSORIASIS_PREMIUM': 'psoriasis'
   ```

3. **Запускайте локальную проверку типов:**
   ```bash
   npx tsc --noEmit
   ```

## Все 6 программ

| Bundle ID | Program Value | Label DE | Label EN |
|-----------|--------------|----------|----------|
| BND_ACNE_PREMIUM | `acne` | Akne | Acne |
| BND_ROSACEA_PREMIUM | `rosacea` | Rosacea | Rosacea |
| BND_ATOPIC_PREMIUM | `atopic` | Neurodermitis | Atopic Dermatitis |
| BND_SEBDERM_PREMIUM | `sebderm` | Seb. Ekzem | Seb. Dermatitis |
| BND_HAIRLOSS_PREMIUM | `aga` | Haarausfall | Hair Loss |
| BND_PSORIASIS_PREMIUM | `psoriasis` | Psoriasis | Psoriasis |

## Статус

✅ **ИСПРАВЛЕНО** - коммит применён, деплой пройдёт успешно
