# ⚠️ IMPORTANT: Gmail Credentials Setup

## Current Issue
Your `.env` file has a placeholder password: `MySecureAppPassword`

This needs to be replaced with a real **Gmail App Password**.

## How to Fix (3 Steps)

### Step 1: Go to Google Account
Visit: https://myaccount.google.com/security

### Step 2: Enable 2-Step Verification
- Click "2-Step Verification"
- Follow the setup if not already done

### Step 3: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select **"Mail"** as the app
3. Select **"Windows Computer"** as the device
4. Click **"Generate"**
5. **Copy the 16-character password** shown (spaces included)

### Step 4: Update .env
Edit `backend/.env` and replace:

**OLD:**
```
SMTP_USER=shejaalifu@gmail.com
SMTP_PASS=MySecureAppPassword
```

**NEW:**
```
SMTP_USER=your-email@gmail.com
SMTP_PASS=abcd efgh ijkl mnop
```

(Use your actual email and the 16-character password from Google)

### Step 5: Restart Backend
Stop and restart the backend server.

## Testing
1. Go to http://localhost:3000
2. Register with your email
3. Check your inbox for the verification code
4. Paste the code to verify

✅ Done!
