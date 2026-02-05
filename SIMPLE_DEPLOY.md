# 🚀 SIMPLE DEPLOYMENT - I'll Guide You Step by Step

I can't access your accounts, but I'll guide you through each step. It's very easy!

## ⚡ What You Need (5 minutes to set up accounts)

1. **GitHub account** (free) - https://github.com
2. **Render account** (free) - https://render.com  
3. **Vercel account** (free) - https://vercel.com
4. **MongoDB Atlas** (already done! ✅)

---

## 📝 Step-by-Step (Follow Exactly)

### STEP 1: Push to GitHub (2 min)

**Open terminal in your project folder and run:**

```bash
git init
git add .
git commit -m "Ready for deployment"
```

**Then:**
1. Go to https://github.com → Sign in
2. Click **"+"** → **"New repository"**
3. Name: `tinysteps`
4. **Don't** check "Initialize with README"
5. Click **"Create repository"**
6. Copy the commands GitHub shows you
7. Run them in your terminal

**OR if you already have a repo:**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

---

### STEP 2: Get MongoDB String (1 min)

1. Go to **MongoDB Atlas** → https://cloud.mongodb.com
2. Click your cluster → **"Connect"**
3. Choose **"Connect your application"**
4. Copy the string
5. Replace `<password>` with your password
6. Add `tiny-step-big-dream` before the `?`:
   ```
   mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority
   ```

✅ **Save this string!**

---

### STEP 3: Deploy Backend - Render (5 min)

1. Go to **https://render.com** → Sign up with GitHub
2. Click **"New +"** → **"Web Service"**
3. Select your GitHub repo
4. Fill in:
   - Name: `tiny-step-backend`
   - Root Directory: `server` ⚠️
   - Build: `npm install && npm run build`
   - Start: `npm start`
   - Plan: **Free**
5. Click **"Advanced"** → Add these environment variables:

**Copy-paste these one by one:**

```
PORT = 10000
NODE_ENV = production
MONGODB_URI = (paste your MongoDB string from Step 2)
JWT_SECRET = al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2
FRONTEND_URL = https://placeholder.vercel.app
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 587
SMTP_SECURE = false
SMTP_USER = MJ278031@students.cavendish.ac.ug
ADMIN_EMAIL = MJ278031@students.cavendish.ac.ug
```

6. Click **"Create Web Service"**
7. Wait 5-10 min
8. Copy your backend URL (e.g., `https://tiny-step-backend.onrender.com`)
9. Go to **"Shell"** tab → Run: `cd server && npm run seed`

---

### STEP 4: Deploy Frontend - Vercel (3 min)

1. Go to **https://vercel.com** → Sign up with GitHub
2. Click **"Add New..."** → **"Project"**
3. Select your repo
4. Add environment variable:
   - Key: `VITE_API_URL`
   - Value: `https://your-backend.onrender.com/api` (use your Render URL)
5. Click **"Deploy"**
6. Wait 2-3 min
7. Copy your Vercel URL

---

### STEP 5: Update CORS (1 min)

1. Go back to **Render dashboard**
2. Your service → **"Environment"** tab
3. Edit `FRONTEND_URL` → Change to your Vercel URL
4. Save → Wait 2 min

---

### STEP 6: Test! ✅

Visit your Vercel URL and login:
- Email: `MJ278031@students.cavendish.ac.ug`
- Password: `admin123`

---

## 🎉 DONE! Your site is live!

**That's it! Follow these 6 steps and you're done!**

---

## 🆘 Need Help?

If you get stuck on any step, tell me which step and I'll help you!
