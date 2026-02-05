# 🚀 DEPLOY IN 15 MINUTES - Follow These Steps

## ✅ Step 1: Push Code to GitHub (2 min)

### If you already have a GitHub repo:
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### If you DON'T have a GitHub repo yet:
1. Go to **https://github.com** → Sign in
2. Click **"+"** → **"New repository"**
3. Name: `tinysteps` (or any name)
4. **Don't** check "Initialize with README"
5. Click **"Create repository"**
6. Copy the commands GitHub shows (they look like this):

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tinysteps.git
git push -u origin main
```

7. Run these commands in your terminal (in the `tinysteps` folder)

---

## ✅ Step 2: Get MongoDB Connection String (1 min)

1. Go to **MongoDB Atlas** → https://cloud.mongodb.com
2. Click on your **cluster** (the database you created)
3. Click **"Connect"** button
4. Choose **"Connect your application"**
5. Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual MongoDB password
7. Add database name at the end: `...mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`

**Final format:**
```
mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority
```

✅ **Copy this - you'll need it for Render!**

---

## ✅ Step 3: Deploy Backend to Render (5 min)

### 3.1 Sign Up
1. Go to **https://render.com**
2. Click **"Get Started for Free"**
3. Sign up with **GitHub** (click "Continue with GitHub")

### 3.2 Create Web Service
1. Click **"New +"** → **"Web Service"**
2. If asked, connect your GitHub account
3. Select your repository (`tinysteps` or whatever you named it)

### 3.3 Configure Service
Fill in these **EXACT** values:

- **Name**: `tiny-step-backend`
- **Region**: Choose closest to you
- **Branch**: `main`
- **Root Directory**: `server` ⚠️ **VERY IMPORTANT!**
- **Runtime**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Plan**: Select **"Free"**

### 3.4 Add Environment Variables

Click **"Advanced"** → Scroll to **"Environment Variables"** → Click **"Add Environment Variable"**

Add these **ONE BY ONE** (click "Add" after each):

**Variable 1:**
- Key: `PORT`
- Value: `10000`

**Variable 2:**
- Key: `NODE_ENV`
- Value: `production`

**Variable 3:**
- Key: `MONGODB_URI`
- Value: `(paste your MongoDB connection string from Step 2)`

**Variable 4:**
- Key: `JWT_SECRET`
- Value: `al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2`

**Variable 5:**
- Key: `FRONTEND_URL`
- Value: `https://placeholder.vercel.app` (we'll update this later)

**Variable 6:**
- Key: `SMTP_HOST`
- Value: `smtp.gmail.com`

**Variable 7:**
- Key: `SMTP_PORT`
- Value: `587`

**Variable 8:**
- Key: `SMTP_SECURE`
- Value: `false`

**Variable 9:**
- Key: `SMTP_USER`
- Value: `MJ278031@students.cavendish.ac.ug`

**Variable 10:**
- Key: `ADMIN_EMAIL`
- Value: `MJ278031@students.cavendish.ac.ug`

**Variable 11 (Optional):**
- Key: `SMTP_PASS`
- Value: `(leave empty or add Gmail app password)`

### 3.5 Deploy
1. Scroll down and click **"Create Web Service"**
2. Wait 5-10 minutes for build
3. When it says "Live", your backend URL will be shown (e.g., `https://tiny-step-backend.onrender.com`)
4. ✅ **COPY AND SAVE THIS URL!**

### 3.6 Seed Database
1. In Render dashboard → Your service → Click **"Shell"** tab (top menu)
2. Type this command and press Enter:
   ```bash
   cd server && npm run seed
   ```
3. Wait for: **"✅ Seeding completed!"**

---

## ✅ Step 4: Deploy Frontend to Vercel (3 min)

### 4.1 Sign Up
1. Go to **https://vercel.com**
2. Click **"Sign Up"**
3. Sign up with **GitHub**

### 4.2 Create Project
1. Click **"Add New..."** → **"Project"**
2. Import your GitHub repository
3. Select your repository

### 4.3 Configure (Usually Auto-Detected)
Verify these settings (Vercel usually detects them automatically):

- **Framework Preset**: `Vite` ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅

### 4.4 Add Environment Variable
1. Click **"Environment Variables"** (left sidebar or in the form)
2. Click **"Add"** or **"Add Another"**
3. Enter:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend.onrender.com/api`
     (Replace `your-backend` with your actual Render URL from Step 3.5)
4. Click **"Add"**

### 4.5 Deploy
1. Click **"Deploy"** button
2. Wait 2-3 minutes
3. Your site will be live at: `https://your-project.vercel.app`
4. ✅ **COPY AND SAVE THIS URL!**

---

## ✅ Step 5: Update CORS (1 min)

1. Go back to **Render dashboard** (https://dashboard.render.com)
2. Click on your service (`tiny-step-backend`)
3. Click **"Environment"** tab (top menu)
4. Find `FRONTEND_URL` in the list
5. Click the **pencil icon** (Edit) next to it
6. Change the value to your Vercel URL: `https://your-project.vercel.app`
7. Click **"Save Changes"**
8. Render will automatically redeploy (wait 2-3 minutes)

---

## ✅ Step 6: Test Your Site!

1. Visit your **Vercel URL** (from Step 4.5)
2. Test the homepage - it should load!
3. Test admin login:
   - Go to: `https://your-project.vercel.app/admin/login`
   - Email: `MJ278031@students.cavendish.ac.ug`
   - Password: `admin123`
   - ⚠️ **CHANGE PASSWORD IMMEDIATELY after logging in!**

---

## 🎉 DONE! Your Site is Live!

**Your Live URLs:**
- 🌐 **Website**: `https://your-project.vercel.app`
- 🔧 **Backend**: `https://your-backend.onrender.com`
- 🔐 **Admin**: `https://your-project.vercel.app/admin/login`

**Cost**: $0.00/month forever! 🎊

---

## 📝 Quick Reference

**Admin Login:**
- Email: `MJ278031@students.cavendish.ac.ug`
- Password: `admin123` (⚠️ CHANGE THIS!)

**JWT_SECRET:**
```
al-Fu58iNEZNDIPpK4a1c340k9va1jeoTwCVbgaoqNanm2
```

---

## 🆘 If Something Goes Wrong

### Backend won't start?
- Check Render → Your service → **"Logs"** tab
- Verify `MONGODB_URI` has correct password
- Make sure all environment variables are added

### Frontend can't connect?
- Check `VITE_API_URL` in Vercel matches: `https://your-backend.onrender.com/api`
- Check `FRONTEND_URL` in Render matches your Vercel URL
- Open browser console (F12) to see errors

### Database connection fails?
- Verify MongoDB Atlas → Network Access → IP whitelist includes `0.0.0.0/0`
- Check connection string has correct password
- Ensure database name is in connection string

---

**Follow these steps exactly and your site will be live in 15 minutes! 🚀**
