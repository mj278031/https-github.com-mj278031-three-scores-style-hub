# Tiny Step Big Dream Foundation

A full production-ready charity/NGO website that accepts donations, showcases projects, and provides an admin dashboard for content management.

## 🚀 Quick Free Deployment

**🚀 READY TO DEPLOY?** See [FINAL_DEPLOYMENT.md](./FINAL_DEPLOYMENT.md) for step-by-step instructions with all values pre-filled!

**Deploy to free hosting in 15 minutes:**
- **Backend**: Render (free) - https://render.com
- **Frontend**: Vercel (free) - https://vercel.com  
- **Database**: MongoDB Atlas (free) - https://www.mongodb.com/cloud/atlas

**Total Cost**: $0/month forever! See [FREE_HOSTING_INFO.md](./FREE_HOSTING_INFO.md) for details.

**Quick Reference:**
- [FINAL_DEPLOYMENT.md](./FINAL_DEPLOYMENT.md) - Complete deployment guide
- [RENDER_ENV_VARS.txt](./RENDER_ENV_VARS.txt) - Copy-paste environment variables for Render
- [VERCEL_ENV_VARS.txt](./VERCEL_ENV_VARS.txt) - Copy-paste environment variable for Vercel

## Features

### Public Website
- **Home Page**: Mission, vision, hero section, and impact statistics
- **About Us**: Foundation story, core values, and team information
- **Projects/Programs**: Dynamic list of charity projects with images and descriptions
- **Donate Page**: Donation form with amount, name, and email (ready for payment gateway integration)
- **Contact Page**: Contact form that stores messages in the database

### Admin Dashboard (Secure)
- **Authentication**: JWT-based admin login (no public signup)
- **Dashboard Stats**: View total funds raised, donation counts, project stats, and message counts
- **Donations Management**: View all donations with filtering and statistics
- **Projects Management**: Full CRUD operations for charity projects
- **Messages Management**: View and manage contact form submissions

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- shadcn/ui component library
- React Router for navigation
- TanStack Query for data fetching
- Framer Motion for animations

### Backend
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Express Validator for input validation
- Rate limiting and security headers

## Project Structure

```
.
├── server/                 # Backend API
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Auth and error handling
│   │   └── scripts/       # Database seeding
│   ├── package.json
│   └── tsconfig.json
├── src/                   # Frontend React app
│   ├── components/        # React components
│   │   ├── admin/         # Admin dashboard components
│   │   └── ui/            # shadcn/ui components
│   ├── pages/             # Page components
│   ├── lib/               # Utilities and API client
│   └── assets/            # Images and static files
├── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or cloud like MongoDB Atlas)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/tiny-step-big-dream
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
FRONTEND_URL=http://localhost:5173
```

4. Seed the database with default admin user and sample projects:
```bash
npm run seed
```

This creates:
- Admin user:
  - Email: `MJ278031@students.cavendish.ac.ug`
  - Password: `admin123`
  - **⚠️ Change this password after first login!**

5. Start the development server:
```bash
npm run dev
```

The API will run on `http://localhost:5000`

### Frontend Setup

1. Install dependencies (from project root):
```bash
npm install
```

2. Create a `.env` file in the project root:
```env
VITE_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Environment Variables

### Backend (`.env` in `server/`)
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens (use a strong random string in production)
- `FRONTEND_URL`: Frontend URL for CORS configuration
- `STRIPE_SECRET_KEY`: Stripe secret key for payment processing (optional)
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret for payment verification (optional)
- `SMTP_HOST`: SMTP server host (e.g., smtp.gmail.com)
- `SMTP_PORT`: SMTP server port (e.g., 587)
- `SMTP_SECURE`: Use secure connection (true/false)
- `SMTP_USER`: SMTP username/email (defaults to MJ278031@students.cavendish.ac.ug)
- `SMTP_PASS`: SMTP password/app password (required for email to work)
- `ADMIN_EMAIL`: Admin email for contact form notifications (defaults to MJ278031@students.cavendish.ac.ug)

### Frontend (`.env` in project root)
- `VITE_API_URL`: Backend API URL
- `VITE_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key for payment processing (optional)

## API Endpoints

### Public Endpoints
- `GET /api/health` - Health check
- `GET /api/stats` - Public statistics
- `GET /api/projects` - Get active projects
- `POST /api/donations` - Create donation
- `POST /api/contacts` - Submit contact form

### Protected Endpoints (Admin)
- `POST /api/auth/login` - Admin login
- `GET /api/donations` - Get all donations
- `GET /api/projects/all` - Get all projects
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/contacts` - Get all messages
- `PATCH /api/contacts/:id/read` - Mark message as read
- `GET /api/stats/detailed` - Detailed statistics
- `POST /api/uploads/image` - Upload project image
- `GET /api/newsletter` - Get all newsletter subscribers
- `GET /api/newsletter/stats` - Get newsletter statistics

## Database Models

- **AdminUser**: Admin authentication credentials
- **Donation**: Donation records with amount, donor info, and status
- **Project**: Charity projects with title, description, goals, and status
- **ContactMessage**: Contact form submissions with read status

## Deployment

### 🚀 Free Hosting Deployment

**Quick Start**: See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed step-by-step instructions.

**Recommended Free Hosting**:
- **Backend**: Render (free tier) - https://render.com
- **Frontend**: Vercel (free tier) - https://vercel.com  
- **Database**: MongoDB Atlas (free tier) - https://www.mongodb.com/cloud/atlas

### Quick Deployment Steps

1. **Set up MongoDB Atlas** (free database)
   - Create account and free cluster
   - Get connection string

2. **Deploy Backend to Render**
   - Connect GitHub repository
   - Set root directory to `server`
   - Add environment variables (see DEPLOYMENT_GUIDE.md)
   - Deploy

3. **Deploy Frontend to Vercel**
   - Connect GitHub repository
   - Add `VITE_API_URL` environment variable
   - Deploy

4. **Update CORS**
   - Update `FRONTEND_URL` in Render with your Vercel URL
   - Redeploy backend

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete instructions and [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) for a deployment checklist.

## Security Considerations

- ✅ Passwords are hashed with bcryptjs
- ✅ JWT tokens for authentication
- ✅ Rate limiting on donation and contact endpoints
- ✅ Input validation on all endpoints
- ✅ CORS configuration
- ✅ Security headers with Helmet
- ✅ Environment variables for secrets

## Production Checklist

- [ ] Change default admin password
- [ ] Set strong `JWT_SECRET` (minimum 32 characters)
- [ ] Use production MongoDB (MongoDB Atlas)
- [ ] Configure CORS with production frontend URL
- [ ] Set `NODE_ENV=production`
- [x] Integrate payment gateway (Stripe) for donations
- [x] Email notifications for donations and contact form
- [x] Donation receipt generation (PDF)
- [x] Newsletter subscription
- [x] Image uploads for projects
- [x] Project progress tracking
- [ ] Set up SSL certificates
- [ ] Configure backup for database
- [ ] Set up monitoring and logging

## Development

### Backend Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run seed` - Seed database with initial data

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is built for Tiny Step Big Dream Foundation.

## Support

For issues or questions, please contact the development team.
