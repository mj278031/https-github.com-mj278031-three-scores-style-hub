# 🚀 Deploy to Supabase - Complete Guide

## 📋 Prerequisites
- GitHub account
- Supabase account (free tier)
- Vercel account (for frontend)

## 🗄️ Step 1: Set Up Supabase Database

1. **Create Supabase Project**:
   - Go to: https://supabase.com
   - Click "Start your project" → Sign up with GitHub
   - Click "New Project"
   - **Organization**: Select your GitHub org
   - **Project Name**: `tiny-step-big-dream`
   - **Database Password**: Generate and save it
   - **Region**: Choose closest to you
   - Click "Create new project"
   - Wait 2-3 minutes for setup

2. **Get Your Credentials**:
   - Go to Project Settings → API
   - Copy **Project URL** (looks like: https://xxxxxxxx.supabase.co)
   - Copy **service_role** key (starts with `eyJ...`)
   - **SAVE THESE!**

3. **Run Database Migrations**:
   - Go to SQL Editor → New query
   - Copy and paste each migration file from `supabase/migrations/`:
     - `001_create_projects.sql`
     - `002_create_donations.sql` 
     - `003_create_newsletter.sql`
   - Run each one separately

## 🎨 Step 2: Deploy Frontend to Vercel

1. **Go to**: https://vercel.com → Sign up with GitHub
2. **New Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository: `mj278031/dream-step-creator`
3. **Environment Variables**:
   ```
   VITE_API_URL = https://your-project-ref.supabase.co/rest/v1
   VITE_SUPABASE_URL = https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY = (your anon key from Supabase)
   ```
4. **Deploy**: Click "Deploy"
   - Wait 2-3 minutes
   - Your site URL: `https://your-project.vercel.app`

## ⚡ Step 3: Deploy Backend to Supabase Edge Functions

1. **Install Supabase CLI** (if you haven't):
   ```bash
   # On Windows with PowerShell
   iwr -useb https://get.supabase.com/install.ps1 | iex
   ```

2. **Initialize Supabase**:
   ```bash
   cd c:\tinysteps
   supabase login
   supabase link --project-ref your-project-ref
   ```

3. **Create Edge Function**:
   ```bash
   supabase functions new api
   ```

4. **Replace Edge Function Code**:
   - Copy contents from `server/src/` to `supabase/functions/api/`
   - Create `supabase/functions/api/index.ts` with your API code

5. **Deploy Edge Functions**:
   ```bash
   supabase functions deploy api --no-verify-jwt
   ```

## 🔧 Step 4: Update Environment Variables

In your Supabase project dashboard:
1. Go to Settings → Edge Functions
2. Add these secrets:
   ```
   STRIPE_SECRET_KEY = (your Stripe secret key)
   STRIPE_WEBHOOK_SECRET = (your Stripe webhook secret)
   JWT_SECRET = (generate random string)
   SMTP_HOST = smtp.gmail.com
   SMTP_PORT = 587
   SMTP_USER = MJ278031@students.cavendish.ac.ug
   SMTP_PASS = (your Gmail app password)
   ADMIN_EMAIL = MJ278031@students.cavendish.ac.ug
   ```

## 🔄 Step 5: Update Frontend Configuration

Update your frontend to use Supabase directly instead of the backend:

1. **Install Supabase client in frontend**:
   ```bash
   npm install @supabase/supabase-js
   ```

2. **Create Supabase client** in `src/lib/supabase.ts`:
   ```typescript
   import { createClient } from '@supabase/supabase-js'

   const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
   const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

   export const supabase = createClient(supabaseUrl, supabaseAnonKey)
   ```

## ✅ Step 6: Test Your Deployment

1. **Visit your Vercel URL**
2. **Test features**:
   - Browse projects
   - Make a donation (test mode)
   - Newsletter signup
   - Admin panel (if implemented)

## 🎉 Done! Your Site is Live!

**Total Time**: ~20 minutes
**Total Cost**: $0.00/month forever!

## 📝 Quick Reference

- **Frontend URL**: `https://your-project.vercel.app`
- **Supabase Dashboard**: `https://app.supabase.com`
- **Edge Functions**: `https://your-project-ref.supabase.co/functions/v1/api`

## 🆘 Troubleshooting

**Database connection issues?**
- Verify your Supabase URL and keys
- Check if migrations ran successfully
- Ensure RLS policies are correct

**Edge Functions not working?**
- Check function logs in Supabase dashboard
- Verify environment variables are set
- Ensure deployment completed successfully

**Frontend can't connect?**
- Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
- Check browser console for errors
- Ensure CORS is configured correctly

---

**You're all set! Your website is now live on Supabase! 🚀**
