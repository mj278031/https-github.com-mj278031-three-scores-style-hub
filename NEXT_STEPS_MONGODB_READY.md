# ✅ MongoDB Atlas Ready - Next Steps!

Great! You've created your MongoDB Atlas database. Now let's deploy your backend and frontend.

## 📋 What You Need from MongoDB Atlas

Make sure you have:
- ✅ MongoDB connection string (with password replaced)
- ✅ Database name: `tiny-step-big-dream`
- ✅ IP whitelist configured (0.0.0.0/0 for free tier)

**Your connection string should look like:**
```
mongodb+srv://admin:YourPassword@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority
```

---

## 🔧 Step 1: Deploy Backend to Render (5 minutes)

### 1.1 Sign Up for Render
1. Go to **https://render.com**
2. Click **"Get Started for Free"**
3. Sign up with **GitHub** (easiest way)

### 1.2 Create Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub account (if not already)
3. Select your repository (`tinysteps` or your repo name)

### 1.3 Configure Service
Fill in these settings:

- **Name**: `tiny-step-backend` (or any name you like)
- **Region**: Choose closest to you
- **Branch**: `main` (or `master`)
- **Root Directory**: `server` ⚠️ **VERY IMPORTANT!**
- **Runtime**: `Node`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm start`
- **Plan**: Select **"Free"** ✅

### 1.4 Add Environment Variables

Click **"Advanced"** → **"Add Environment Variable"** and add these one by one:

```
PORT = 10000
```

```
NODE_ENV = production
```

```
MONGODB_URI = (paste your MongoDB connection string here)
```
**Example**: `mongodb+srv://admin:YourPassword@cluster0.xxxxx.mongodb.net/tiny-step-big-dream?retryWrites=true&w=majority`

```
JWT_SECRET = (generate a random 32+ character string)
```
**To generate**: Run in terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Or use: https://randomkeygen.com/ (use "CodeIgniter Encryption Keys")

```
FRONTEND_URL = https://your-app.vercel.app
```
**Note**: We'll update this after deploying frontend. For now, use a placeholder.

```
SMTP_HOST = smtp.gmail.com
```

```
SMTP_PORT = 587
```

```
SMTP_SECURE = false
```

```
SMTP_USER = MJ278031@students.cavendish.ac.ug
```

```
SMTP_PASS = (your Gmail app password - leave empty if not setting up email)
```
**Optional**: Only if you want email notifications

```
ADMIN_EMAIL = MJ278031@students.cavendish.ac.ug
```

### 1.5 Deploy
1. Click **"Create Web Service"**
2. Wait 5-10 minutes for build to complete
3. Your backend will be live at: `https://tiny-step-backend.onrender.com` (or similar)
4. ✅ **SAVE THIS URL!**

### 1.6 Seed Database
1. In Render dashboard → Your service → Click **"Shell"** tab
2. Run this command:
   ```bash
   cd server && npm run seed
   ```
3. Wait for: **"✅ Seeding completed!"**
4. This creates your admin user

---

## 🎨 Step 2: Deploy Frontend to Vercel (3 minutes)

### 2.1 Sign Up for Vercel
1. Go to **https://vercel.com**
2. Click **"Sign Up"**
3. Sign up with **GitHub**

### 2.2 Create New Project
1. Click **"Add New..."** → **"Project"**
2. Import your GitHub repository
3. Select your repository

### 2.3 Configure Project
Vercel usually auto-detects these, but verify:

- **Framework Preset**: `Vite` ✅
- **Root Directory**: `./` (root) ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅
- **Install Command**: `npm install` ✅

### 2.4 Add Environment Variable
1. Click **"Environment Variables"**
2. Add:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://your-backend.onrender.com/api`
     (Replace `your-backend` with your actual Render backend URL)
3. Click **"Add"**

### 2.5 Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes
3. Your site will be live at: `https://your-project.vercel.app`
4. ✅ **SAVE THIS URL!**

---

## 🔄 Step 3: Update CORS (1 minute)

1. Go back to **Render dashboard**
2. Your service → **"Environment"** tab
3. Find `FRONTEND_URL` → Click **"Edit"** (pencil icon)
4. Change value to your Vercel URL: `https://your-project.vercel.app`
5. Click **"Save Changes"**
6. Render will automatically redeploy (wait 2-3 minutes)

---

## ✅ Step 4: Test Your Site!

1. Visit your **Vercel URL**
2. Test the homepage
3. Test admin login:
   - Go to: `https://your-project.vercel.app/admin/login`
   - Email: `MJ278031@students.cavendish.ac.ug`
   - Password: `admin123`
   - ⚠️ **CHANGE PASSWORD IMMEDIATELY after first login!**

---

## 🎉 You're Done!

Your website is now live and completely free!

**Your URLs:**
- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-backend.onrender.com`
- **Admin**: `https://your-project.vercel.app/admin/login`

---

## 🆘 Troubleshooting

### Backend won't start?
- Check Render logs (click "Logs" tab)
- Verify `MONGODB_URI` is correct (check password is replaced)
- Ensure all required environment variables are set

### Frontend can't connect to backend?
- Verify `VITE_API_URL` in Vercel matches: `https://your-backend.onrender.com/api`
- Check `FRONTEND_URL` in Render matches your Vercel URL
- Open browser console (F12) and check for errors

### Database connection fails?
- Verify MongoDB Atlas IP whitelist includes `0.0.0.0/0`
- Check connection string has correct password
- Ensure database name is in connection string: `...mongodb.net/tiny-step-big-dream?...`

---

## 📝 Quick Checklist

- [ ] MongoDB Atlas connection string ready
- [ ] Render account created
- [ ] Backend deployed to Render
- [ ] Database seeded (admin user created)
- [ ] Vercel account created
- [ ] Frontend deployed to Vercel
- [ ] CORS updated in Render
- [ ] Site tested and working
- [ ] Admin password changed

---

**Need more help?** See [DEPLOY_NOW.md](./DEPLOY_NOW.md) for complete instructions.
