# 🌍 Hosting Provider Setup Guide

## Quick Comparison

| Provider | Cost | Setup Time | Auto-Deploy | Free Tier | Recommendation |
|----------|------|-----------|------------|-----------|-----------------|
| **Vercel** | $20/mo | 2 min | ✓ (GitHub) | Limited | ⭐⭐⭐⭐⭐ Best |
| **Railway** | $5+/mo | 3 min | ✓ (GitHub) | $5 credit | ⭐⭐⭐⭐⭐ Easiest |
| **Render** | $7/mo | 3 min | ✓ (GitHub) | Limited | ⭐⭐⭐⭐ Good |
| **Heroku** | $25+/mo | 5 min | ✓ (GitHub) | No | ⭐⭐⭐ Legacy |
| **DigitalOcean** | $4-6/mo | 10 min | ✗ Manual | No | ⭐⭐⭐⭐ DIY |

---

## 1️⃣ VERCEL (Recommended for Next.js-like apps)

### Why Vercel?
- Best performance (CDN globally)
- Automatic deployments from Git
- Great free tier for testing
- Excellent support

### Setup:
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Ready for deployment"
git push -u origin main

# 2. Go to vercel.com/new
# 3. Connect GitHub repository
# 4. Set environment variables:
#    GEMINI_API_KEY=<key>
#    VITE_SUPABASE_URL=...
#    VITE_SUPABASE_ANON_KEY=...
#    RESEND_API_KEY=...
# 5. Click Deploy
```

### Limitations:
- Serverless functions (can't use background jobs for reminders)
- Need to migrate reminders to third-party cron job (EasyCron, IFTTT)

---

## 2️⃣ RAILWAY (Best for Express servers)

### Why Railway?
- Perfect for Node.js servers
- Background jobs work fine
- Cheap & simple pricing
- Good documentation

### Setup:
```bash
# 1. Go to railway.app
# 2. Login with GitHub
# 3. Create new project → GitHub repo
# 4. Add environment variables (same as above)
# 5. Railway auto-deploys from main branch
```

### Pricing:
- $5/month project minimum
- `$0.50/GB-hour` for compute
- Estimated: $5-15/month for this app

---

## 3️⃣ RENDER (Easy & Affordable)

### Why Render?
- Good free tier to start
- Simple dashboard
- Auto-deploys from Git
- Good for small projects

### Setup:
```bash
# 1. Go to render.com
# 2. Click "New +" → Web Service
# 3. Connect GitHub
# 4. Select repository
# 5. Configure:
#    Build Command: npm install
#    Start Command: npm start
# 6. Set environment variables
```

---

## 4️⃣ HEROKU (Legacy but works)

### Why Heroku?
- Oldest & most reliable
- Good documentation
- Free tier removed (pay-per-use now)

### Setup:
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create ekol-protez

# Set environment variables
heroku config:set GEMINI_API_KEY=<key>
heroku config:set VITE_SUPABASE_URL=<url>
# ... set all variables

# Deploy
git push heroku main
```

---

## 5️⃣ DIGITALOCEAN APP PLATFORM (Most Control)

### Why DigitalOcean?
- Cheapest for long-term ($4-6/month)
- Full control
- Good for production

### Setup:
```bash
# 1. Go to DigitalOcean.com
# 2. Create → App Platform
# 3. Connect GitHub
# 4. Select repository
# 5. Configure deployment:
#    Runtime: Node.js
#    Build: npm install
#    Run: npm start
# 6. Add environment variables
# 7. Deploy
```

---

## Environment Variables Template

For ANY provider, set these:

```
GEMINI_API_KEY=YOUR_GEMINI_KEY_HERE
VITE_SUPABASE_URL=https://utcstdrsnkjecmlgxabc.supabase.co
VITE_SUPABASE_ANON_KEY=sbp_902986f6ab10641d446e0927ed491295e0418bbd
RESEND_API_KEY=YOUR_RESEND_KEY_HERE
NODE_ENV=production
PORT=3000
```

---

## Post-Deployment Verification

After deployment, test:

```bash
# 1. Visit your app URL
# 2. Home page loads → ✓
# 3. Click "Randevu Yap" (Turkish) or Booking → ✓
# 4. Try booking → Check email for confirmation
# 5. Visit /login (should redirect or show login)
# 6. Check server logs for errors
```

---

## Setting Up Automated Reminders

### For Serverless (Vercel):
1. Use **EasyCron** or **IFTTT**
2. Create cron job hitting: `https://your-domain.com/api/process-reminders`
3. Schedule: Every 1 hour

### For Traditional Servers (Railway, Render):
- Reminders run automatically in background ✓
- No additional setup needed

### For DigitalOcean:
- Add cron job OR let background job run

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Build fails | Check Node version (18+), ensure `npm install` works locally |
| Emails not sending | Verify Resend API key, check sender domain |
| Database errors | Check Supabase credentials in .env |
| Page goes blank | Check browser console (F12), check server logs |
| Reminders not working | For Vercel, needs external cron. For others, already works. |

---

## My Recommendation

**For you:** Use **Railway**
- ✓ Cheapest reasonable option ($5-15/month)
- ✓ Reminders work out-of-the-box
- ✓ GitHub auto-deploy
- ✓ Easy debugging
- ✓ Best support

**To get started:**
1. Push to GitHub
2. Go to railway.app
3. Connect repo
4. Add env vars
5. Done! 🚀
