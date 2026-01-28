# Email Verification System

A complete MERN stack application with email verification using Nodemailer.

## Features

- ✅ User Registration with password validation
- ✅ Email verification with 6-digit code
- ✅ Resend verification code functionality
- ✅ Secure password storage with bcrypt
- ✅ User Login with verified email requirement
- ✅ Beautiful UI with Tailwind CSS and React Icons
- ✅ Responsive design for all devices

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Nodemailer** - Email service
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **React Icons** - Icons library
- **Axios** - HTTP client

## Project Structure

```
backend/
├── config/
│   ├── db.js              # MongoDB connection
│   └── mailer.js          # Nodemailer configuration
├── controllers/
│   └── authController.js  # Auth logic
├── models/
│   └── User.js            # User schema
├── routes/
│   └── authRoutes.js      # Auth routes
├── .env                   # Environment variables
├── server.js              # Express app
└── package.json

frontend/
├── src/
│   ├── context/
│   │   └── AuthContext.jsx       # Auth state management
│   ├── pages/
│   │   ├── Register.jsx          # Registration page
│   │   ├── Verify.jsx            # Email verification page
│   │   ├── Home.jsx              # Dashboard/Home page
│   │   └── Login.jsx             # Login page
│   ├── services/
│   │   └── authService.js        # API calls
│   ├── App.jsx                   # Main component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your credentials:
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

**Gmail Setup for Nodemailer:**
- Enable 2-Step Verification in Google Account
- Generate an App Password for "Mail"
- Use that password in `SMTP_PASS`

4. Start the backend:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

### Registration Flow

1. User enters email and password on the registration page
2. System validates input and creates user account
3. Verification code (6 digits) is sent to user's email via Nodemailer
4. User enters the code on verification page
5. Email is verified and user can login

### Login Flow

1. User enters email and password
2. System checks if email is verified
3. If verified and password matches, user is logged in
4. User is redirected to home page showing success message

### Verification Code

- Code expires after 10 minutes (600000 ms)
- User can request a new code if expired
- Invalid codes show appropriate error messages

## API Endpoints

### POST /api/auth/register
Register a new user
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST /api/auth/verify-email
Verify email with code
```json
{
  "email": "user@example.com",
  "verificationCode": "123456"
}
```

### POST /api/auth/login
Login user
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST /api/auth/resend-code
Resend verification code
```json
{
  "email": "user@example.com"
}
```

## Features Details

### Security
- Passwords are hashed using bcryptjs
- Verification codes are stored in database
- Codes expire after 10 minutes
- Email validation on both frontend and backend

### User Experience
- Beautiful gradient UI with smooth animations
- Clear error and success messages
- Loading states for all async operations
- Resend code functionality
- Responsive design for mobile and desktop

## Troubleshooting

### Email not sending
- Check Gmail app password is correct
- Enable "Less secure app access" if needed
- Check SMTP settings in .env

### MongoDB connection fails
- Ensure MongoDB is running locally
- Check MONGO_URI in .env is correct
- Verify MongoDB port (default: 27017)

### CORS errors
- Frontend proxy is configured in vite.config.js
- Backend CORS is enabled for all origins

## Future Enhancements

- JWT token-based authentication
- Password reset functionality
- Social media login
- Two-factor authentication
- Email templates customization
- Rate limiting for API endpoints
- Admin dashboard

## License

MIT License

## Support

For issues or questions, please open an issue in the repository.
