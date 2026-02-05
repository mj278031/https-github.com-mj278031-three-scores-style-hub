# 🚀 DEPLOY NOW - Step by Step

Follow these exact steps to deploy your website for FREE:

## 📦 Step 1: Prepare Your Code (2 minutes)

```bash
# Make sure everything is committed
git add .
git commit -m "Ready for free deployment"
git push origin main
```

## 🗄️ Step 2: MongoDB Atlas (3 minutes)

1. **Sign Up**: https://www.mongodb.com/cloud/atlas/register
2. **Create Cluster**:
   - Click "Build a Database"
   - Select **FREE (M0)** tier
   - Choose region closest to you
   - Click "Create"
3. **Create User**:
   - Go to "Database Access" → "Add New Database User"
   - Username: `admin`
   - Password: Click "Autogenerate Secure Password" (SAVE IT!)
   - Role: "Atlas admin"
   - Click "Add User"
4. **Network Access**:
   - Go to "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"
5. **Get Connection String**:
   - Go to "Database" → Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your saved password
   - Add database name at the end: `...mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`
   
   **Example**: `mongodb+srv://admin:YourPassword123@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`

✅ **SAVE THIS CONNECTION STRING!**

## 🔧 Step 3: Deploy Backend to Render (5 minutes)

1. **Sign Up**: https://render.com → Sign up with GitHub
2. **New Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub account
   - Select your repository
3. **Configure**:
   - **Name**: `tiny-step-backend`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `server` ⚠️ IMPORTANT!
   - **Runtime**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: **Free** ✅
4. **Environment Variables** (Click "Advanced" → "Add Environment Variable"):
   
   Add these one by one:
   ```
   PORT = 10000
   NODE_ENV = production
   MONGODB_URI = (paste your MongoDB connection string here)
   JWT_SECRET = (generate random 32+ character string)
   FRONTEND_URL = https://your-app.vercel.app (we'll update this after Vercel)
   SMTP_HOST = smtp.gmail.com
   SMTP_PORT = 587
   SMTP_SECURE = false
   SMTP_USER = MJ278031@students.cavendish.ac.ug
   SMTP_PASS = (your Gmail app password - optional)
   ADMIN_EMAIL = MJ278031@students.cavendish.ac.ug
   ```
   
   **To generate JWT_SECRET**, run in terminal:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   
   Or use: https://randomkeygen.com/ (use "CodeIgniter Encryption Keys")
5. **Deploy**: Click "Create Web Service"
   - Wait 5-10 minutes for build
   - Your backend URL: `https://tiny-step-backend.onrender.com` (or similar)
   - ✅ **SAVE THIS URL!**

6. **Seed Database**:
   - In Render dashboard → Your service → "Shell" tab
   - Run: `cd server && npm run seed`
   - Wait for: "✅ Seeding completed!"

## 🎨 Step 4: Deploy Frontend to Vercel (3 minutes)

1. **Sign Up**: https://vercel.com → Sign up with GitHub
2. **New Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository
3. **Configure** (usually auto-detected):
   - Framework Preset: **Vite** ✅
   - Root Directory: `./` ✅
   - Build Command: `npm run build` ✅
   - Output Directory: `dist` ✅
4. **Environment Variables**:
   - Click "Environment Variables"
   - Add: `VITE_API_URL` = `https://your-backend.onrender.com/api`
     (Replace `your-backend` with your actual Render URL)
5. **Deploy**: Click "Deploy"
   - Wait 2-3 minutes
   - Your site URL: `https://your-project.vercel.app`
   - ✅ **SAVE THIS URL!**

## 🔄 Step 5: Update CORS (1 minute)

1. Go back to **Render dashboard**
2. Your service → "Environment" tab
3. Find `FRONTEND_URL` → Click "Edit"
4. Change value to your Vercel URL: `https://your-project.vercel.app`
5. Click "Save Changes"
6. Render will auto-redeploy (wait 2-3 minutes)

## ✅ Step 6: Test Your Site!

1. Visit your Vercel URL
2. Test admin login:
   - URL: `https://your-project.vercel.app/admin/login`
   - Email: `MJ278031@students.cavendish.ac.ug`
   - Password: `admin123`
   - ⚠️ **CHANGE PASSWORD IMMEDIATELY!**

## 🎉 Done! Your Site is Live!

**Total Time**: ~15 minutes
**Total Cost**: $0.00/month forever!

## 📝 Quick Reference

- **Backend URL**: `https://your-backend.onrender.com`
- **Frontend URL**: `https://your-project.vercel.app`
- **Admin Login**: See above

## 🆘 Troubleshooting

**Backend won't start?**
- Check Render logs
- Verify MongoDB connection string is correct
- Ensure all environment variables are set

**Frontend can't connect?**
- Verify `VITE_API_URL` in Vercel matches your Render URL + `/api`
- Check `FRONTEND_URL` in Render matches your Vercel URL
- Check browser console for errors

**Need more help?**
- See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed guide
- See [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) for checklist

---

**You're all set! Your website is now live and completely free! 🚀**
