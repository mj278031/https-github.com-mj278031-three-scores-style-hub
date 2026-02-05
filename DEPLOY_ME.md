# 🚀 DEPLOY ME - I'll Guide You!

I can't access your accounts, but I'll walk you through EVERY step!

## ⚡ Super Quick Version

**Just 3 Steps:**

1. **Push code** (I just prepared it - see below)
2. **Deploy backend** on Render (5 min - I'll guide you)
3. **Deploy frontend** on Vercel (3 min - I'll guide you)

---

## ✅ STEP 1: Push Your Code (I Just Prepared It!)

Your code is ready! Just run:

```bash
git push origin main
```

**If you get an error**, tell me what it says and I'll help!

---

## ✅ STEP 2: Deploy Backend - I'll Guide You!

### Go to Render:
1. Open: **https://render.com**
2. Sign up with GitHub (click "Continue with GitHub")
3. Click **"New +"** → **"Web Service"**
4. Select your repository

### Fill in these EXACT values:
- **Name**: `tiny-step-backend`
- **Root Directory**: `server` ⚠️ **THIS IS CRITICAL!**
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Plan**: **Free**

### Add Environment Variables:
Click **"Advanced"** → **"Environment Variables"** → Add these:

**Just copy each one:**

1. `PORT` = `10000`
2. `NODE_ENV` = `production`
3. `MONGODB_URI` = (paste your MongoDB connection string)
4. `JWT_SECRET` = `al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2`
5. `FRONTEND_URL` = `https://placeholder.vercel.app`
6. `SMTP_HOST` = `smtp.gmail.com`
7. `SMTP_PORT` = `587`
8. `SMTP_SECURE` = `false`
9. `SMTP_USER` = `MJ278031@students.cavendish.ac.ug`
10. `ADMIN_EMAIL` = `MJ278031@students.cavendish.ac.ug`

### Deploy:
1. Click **"Create Web Service"**
2. Wait 5-10 minutes
3. **Copy your backend URL** (e.g., `https://tiny-step-backend.onrender.com`)
4. Go to **"Shell"** tab → Run: `cd server && npm run seed`

---

## ✅ STEP 3: Deploy Frontend - I'll Guide You!

### Go to Vercel:
1. Open: **https://vercel.com**
2. Sign up with GitHub
3. Click **"Add New..."** → **"Project"**
4. Select your repository

### Add Environment Variable:
- **Key**: `VITE_API_URL`
- **Value**: `https://your-backend.onrender.com/api` (use your Render URL)

### Deploy:
1. Click **"Deploy"**
2. Wait 2-3 minutes
3. **Copy your Vercel URL**

### Update CORS:
1. Go back to **Render**
2. Environment → Edit `FRONTEND_URL` → Paste your Vercel URL
3. Save → Wait 2 min

---

## ✅ DONE! Test It!

Visit your Vercel URL and login:
- Email: `MJ278031@students.cavendish.ac.ug`
- Password: `admin123`

---

## 🆘 I'm Here to Help!

**Tell me:**
- Which step you're on
- What's happening (error, confusion, etc.)
- I'll help you immediately!

**Example**: "Step 2 - Render build failed" → I'll help fix it!

---

**That's it! Just follow these 3 steps! 🚀**
