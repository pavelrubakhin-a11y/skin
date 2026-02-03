# Troubleshooting

## Common Errors & Fixes

### Error: Module not found

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: Can't resolve '@/contexts/...'

**Solution:** Make sure `tsconfig.json` has paths configured:
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### Error: Image domains not configured

**Solution:** Already fixed in `next.config.js`. If you still see errors, restart dev server:
```bash
# Stop server (Ctrl+C)
npm run dev
```

### Error: localStorage is not defined

**Cause:** Server-side rendering trying to access localStorage

**Solution:** Already fixed with `mounted` state in contexts. If you see this:
1. Clear browser cache
2. Restart dev server

### Error: Hydration failed

**Cause:** Server/client mismatch in contexts

**Solution:** Contexts return `null` until mounted. Already implemented:
```tsx
if (!mounted) return null;
```

### Port 3000 already in use

**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

## Data Directory Issues

### Orders not saving

**Check:**
1. `data/` directory exists (auto-created)
2. Write permissions
3. Check console for errors

### Can't read orders.json

**Solution:** File is created on first order. If missing:
```bash
mkdir -p data
echo "[]" > data/orders.json
```

## Build Issues

### Build fails with type errors

**Solution:**
```bash
# Check TypeScript
npx tsc --noEmit

# If errors, fix types or temporarily skip:
npm run build -- --no-lint
```

### Tailwind styles not applying

**Solution:**
```bash
# Rebuild CSS
rm -rf .next
npm run dev
```

## Browser Issues

### Cart not opening

**Check:**
1. Console for errors
2. localStorage enabled
3. JavaScript enabled

### Language toggle not working

**Check:**
1. Console for errors
2. localStorage enabled
3. Hard refresh (Cmd+Shift+R / Ctrl+Shift+R)

## Development Tips

### Hot reload not working

**Solution:**
```bash
# Restart dev server
# Stop with Ctrl+C
npm run dev
```

### Changes not reflecting

1. Hard refresh browser
2. Clear browser cache
3. Restart dev server
4. Check you're editing correct file

### CSS changes not showing

1. Check `globals.css` is imported in `layout.tsx`
2. Restart dev server
3. Clear browser cache

## Getting Help

If issues persist:

1. **Check console** for detailed errors
2. **Check terminal** where `npm run dev` runs
3. **Check file paths** - Next.js is case-sensitive
4. **Email:** rubakhin@joom.com with:
   - Error message
   - Steps to reproduce
   - Screenshot if applicable
