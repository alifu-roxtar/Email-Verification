# MERN Email Verification System - Quick Start Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB running locally
- Gmail account with app password

## Quick Setup (5 minutes)

### 1. Backend Setup
```bash
cd backend
npm install
```

Update `.env`:
```
MONGO_URI=mongodb://localhost:27017/email-verification
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
JWT_SECRET=your-jwt-secret-key
VERIFICATION_CODE_EXPIRY=600000
```

Start backend:
```bash
npm run dev
```

### 2. Frontend Setup (in another terminal)
```bash
cd frontend
npm install
npm run dev
```

### 3. Test the Application
- Go to http://localhost:3000
- Register with your email
- Check your email for verification code
- Enter code to verify
- You'll be redirected to success page

## Key Features
✅ Registration with email & password
✅ Email verification with Nodemailer
✅ 6-digit verification code
✅ Code expires in 10 minutes
✅ Resend code functionality
✅ Secure password hashing
✅ Beautiful Tailwind UI
✅ React Icons integration

## Ports
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## Gmail Setup
1. Go to Google Account Security Settings
2. Enable 2-Step Verification
3. Create App Password for "Mail"
4. Use this password in SMTP_PASS

Done! 🎉
