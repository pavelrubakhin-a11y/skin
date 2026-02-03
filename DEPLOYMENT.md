# 🚀 DEPLOYMENT GUIDE

## Quick Deploy to Vercel (Recommended)

### Prerequisites
- GitHub account
- Vercel account (free tier works)

### Step-by-Step (5 minutes)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Onfy Skincare landing page"
   git remote add origin https://github.com/YOUR_USERNAME/onfy-skincare.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Import"

3. **Configure Environment Variables** (Optional - for emails)
   - Click "Environment Variables"
   - Add:
     ```
     EMAIL_PROVIDER=resend
     RESEND_API_KEY=your_api_key_here
     ADMIN_EMAIL=rubakhin@joom.com
     EMAIL_FROM=noreply@onfy.de
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Done! 🎉

5. **Your site is live at:**
   ```
   https://your-project-name.vercel.app/skincare
   ```

---

## Alternative: Deploy to Node Server

### Prerequisites
- Node.js 18+
- Server with public IP (DigitalOcean, AWS, etc.)

### Step-by-Step

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Set environment variables**
   ```bash
   # Create .env file
   cp .env.example .env
   
   # Edit .env with your values
   nano .env
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Server runs on:**
   ```
   http://localhost:3000/skincare
   ```

5. **Setup reverse proxy (nginx)**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Setup PM2 (process manager)**
   ```bash
   npm install -g pm2
   pm2 start npm --name "onfy-skincare" -- start
   pm2 save
   pm2 startup
   ```

---

## Custom Domain Setup

### On Vercel

1. Go to Project Settings → Domains
2. Add your custom domain (e.g., `skincare.onfy.de`)
3. Add DNS records as instructed by Vercel:
   ```
   Type: A
   Name: skincare
   Value: 76.76.21.21
   ```
4. Wait for DNS propagation (5-30 min)
5. SSL certificate auto-configured ✓

### On Your Server

1. **Point domain to server IP**
   ```
   Type: A
   Name: skincare
   Value: YOUR_SERVER_IP
   ```

2. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d skincare.onfy.de
   ```

---

## Email Provider Setup

### Option 1: Resend (Recommended)

1. **Sign up:** https://resend.com
2. **Create API key:** Dashboard → API Keys → Create
3. **Add to .env:**
   ```env
   EMAIL_PROVIDER=resend
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   ADMIN_EMAIL=rubakhin@joom.com
   ```
4. **Verify domain** (optional, for custom sender):
   - Add DNS records as instructed
   - Use `noreply@onfy.de` as sender

### Option 2: SendGrid

1. **Sign up:** https://sendgrid.com
2. **Create API key:** Settings → API Keys → Create
3. **Add to .env:**
   ```env
   EMAIL_PROVIDER=sendgrid
   SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
   ADMIN_EMAIL=rubakhin@joom.com
   ```

### Option 3: Mailgun

1. **Sign up:** https://mailgun.com
2. **Add domain:** Sending → Domains → Add
3. **Get API key:** Settings → API Keys
4. **Add to .env:**
   ```env
   EMAIL_PROVIDER=mailgun
   MAILGUN_API_KEY=key-xxxxxxxxxxxxx
   MAILGUN_DOMAIN=mg.yourdomain.com
   ADMIN_EMAIL=rubakhin@joom.com
   ```

---

## Post-Deployment Checklist

### Essential

- [ ] Test landing page loads: `/skincare`
- [ ] Test language toggle (DE/EN)
- [ ] Complete full quiz flow
- [ ] Submit test lead (check email)
- [ ] Add bundle to cart
- [ ] Complete test checkout
- [ ] Verify order email received
- [ ] Check `/admin/analytics` dashboard
- [ ] Test on mobile device
- [ ] Test on different browsers (Chrome, Firefox, Safari)

### Production Data

- [ ] Replace placeholder SKUs with real product IDs
- [ ] Update product images with real photos
- [ ] Update bundle prices (if needed)
- [ ] Review all DE/EN translations
- [ ] Fill legal pages (Privacy, Terms, Imprint)

### Analytics & Marketing

- [ ] Add Google Analytics 4 (optional)
- [ ] Add Facebook Pixel (optional)
- [ ] Setup conversion tracking
- [ ] Test UTM parameters
- [ ] Configure goal tracking

### Performance

- [ ] Check Lighthouse score (aim for 90+)
- [ ] Test page load speed (<3s)
- [ ] Verify mobile performance
- [ ] Check Core Web Vitals

---

## Monitoring Setup

### Vercel Analytics (Free)

1. Enable in Project Settings → Analytics
2. View real-time traffic and performance
3. Monitor Web Vitals

### Google Analytics 4

1. Create GA4 property
2. Get Measurement ID (G-XXXXXXXXXX)
3. Add to layout.tsx:
   ```tsx
   <Script
     src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
     strategy="afterInteractive"
   />
   ```

### Uptime Monitoring

**Free options:**
- UptimeRobot (https://uptimerobot.com)
- StatusCake (https://www.statuscake.com)

Setup:
1. Add your URL: `https://yourdomain.com/skincare`
2. Set check interval: 5 minutes
3. Add alert email: `rubakhin@joom.com`

---

## Backup Strategy

### Vercel (Automatic)

- ✅ Code backed up on GitHub
- ✅ Deployments kept for 30 days
- ✅ Rollback to any previous version

### Manual Backups

**Data files** (leads, orders, events):
```bash
# Download from server
scp user@server:/path/to/project/data/*.json* ./backups/
scp user@server:/path/to/project/data/*.jsonl ./backups/

# Schedule daily backups (cron)
0 2 * * * tar -czf /backups/onfy-data-$(date +\%Y\%m\%d).tar.gz /path/to/data/
```

### Database Migration (Future)

When moving from JSON to database:
```bash
# Export JSON data
node scripts/export-data.js > data-export.json

# Import to database
node scripts/import-to-db.js data-export.json
```

---

## Troubleshooting Deployment

### Build Errors

**Problem:** TypeScript errors  
**Solution:**
```bash
npm run build
# Fix errors shown
```

**Problem:** Missing dependencies  
**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Runtime Errors

**Problem:** 500 errors on API routes  
**Solution:** Check Vercel logs or server logs

**Problem:** Emails not sending  
**Solution:** Verify env variables, check API key validity

**Problem:** Data not persisting  
**Solution:** Check file permissions on server:
```bash
chmod 755 data/
chmod 644 data/*.json*
```

### Performance Issues

**Problem:** Slow page load  
**Solution:**
- Enable Vercel Edge Network
- Optimize images (use next/image)
- Check Lighthouse report

**Problem:** API timeouts  
**Solution:**
- Increase timeout in vercel.json:
  ```json
  {
    "functions": {
      "app/api/**": {
        "maxDuration": 10
      }
    }
  }
  ```

---

## Scaling Considerations

### When to scale

- **1,000+ daily visitors:** Current setup handles fine
- **10,000+ daily visitors:** Consider:
  - Database (PostgreSQL) instead of JSON
  - Redis caching
  - CDN for static assets
  
- **100,000+ daily visitors:** Consider:
  - Microservices architecture
  - Queue system for emails
  - Dedicated analytics database
  - Load balancer

### Migration Path

1. **Phase 1** (Current): JSON storage ✅
2. **Phase 2** (1K+ users): PostgreSQL + Redis
3. **Phase 3** (10K+ users): Microservices + Queue
4. **Phase 4** (100K+ users): Full cloud architecture

---

## Rollback Procedure

### On Vercel

1. Go to Deployments tab
2. Find previous stable deployment
3. Click "..." → "Promote to Production"
4. Confirm
5. Done! (instant rollback)

### On Server

```bash
# Revert to previous Git commit
git log --oneline  # Find commit hash
git checkout COMMIT_HASH
npm install
npm run build
pm2 restart onfy-skincare
```

---

## Security Hardening

### SSL/HTTPS

- ✅ Automatic on Vercel
- ✅ Let's Encrypt on custom server

### Environment Variables

- ✅ Never commit `.env` file
- ✅ Use Vercel secrets for sensitive data
- ✅ Rotate API keys quarterly

### Rate Limiting (Future)

Add to `next.config.js`:
```javascript
async headers() {
  return [
    {
      source: '/api/:path*',
      headers: [
        { key: 'X-RateLimit-Limit', value: '100' },
        { key: 'X-RateLimit-Remaining', value: '99' }
      ]
    }
  ]
}
```

---

## Support Contacts

### Technical Issues
- **Developer:** Base44
- **Email:** rubakhin@joom.com

### Hosting
- **Vercel Support:** https://vercel.com/support
- **Response:** 24-48 hours

### Email Provider
- **Resend:** support@resend.com
- **SendGrid:** support@sendgrid.com
- **Mailgun:** support@mailgun.com

---

## Launch Checklist Final

### Pre-Launch (Day -1)
- [ ] Full QA testing completed
- [ ] Production data loaded
- [ ] Email notifications tested
- [ ] Analytics tracking verified
- [ ] Legal pages filled
- [ ] Stakeholder approval received

### Launch Day
- [ ] Deploy to production
- [ ] Verify live site functionality
- [ ] Send test order
- [ ] Monitor analytics for first hour
- [ ] Check email delivery
- [ ] Announce launch to marketing team

### Post-Launch (Day +1)
- [ ] Review first 24h analytics
- [ ] Check for any errors/bugs
- [ ] Respond to user feedback
- [ ] Monitor conversion rates
- [ ] Optimize based on data

---

**Deployment Status:** ✅ Ready  
**Estimated Deploy Time:** 5 minutes (Vercel)  
**Complexity:** Low  

**Go Live! 🚀**
