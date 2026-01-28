# Gmail Configuration Guide for Email Verification System

## How to Enable Gmail to Send Verification Codes

### Step 1: Enable 2-Step Verification
1. Go to your Google Account: https://myaccount.google.com
2. Click on "Security" in the left menu
3. Scroll down to "How you sign in to Google"
4. Enable "2-Step Verification" if not already enabled
5. Follow the prompts to complete 2-Step setup

### Step 2: Generate App Password
1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" as the app
3. Select "Windows Computer" (or your device) as the device
4. Click "Generate"
5. Google will show you a 16-character password
6. **Copy this password** - you'll use it in the .env file

### Step 3: Update .env File
Update the `.backend/.env` file with your credentials:

```
MONGO_URI=mongodb://localhost:27017/email-verification
PORT=5000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-16-character-app-password
JWT_SECRET=your-jwt-secret-key
VERIFICATION_CODE_EXPIRY=600000
```

**Example:**
```
SMTP_USER=shejaalifu@gmail.com
SMTP_PASS=abcd efgh ijkl mnop
```

### Step 4: Restart Backend
Stop the current backend process and restart it:
```bash
cd backend
npm run dev
```

## Troubleshooting

### Email Not Sending
- **Check credentials**: Ensure SMTP_USER and SMTP_PASS are correct
- **Check 2-Step**: Make sure 2-Step Verification is enabled on your Google Account
- **Use App Password**: Don't use your regular Gmail password - use the 16-character App Password
- **Check logs**: Look at backend console for specific error messages

### "Invalid login" Error
This means the credentials in .env are incorrect. Re-check:
1. Email address is correct
2. App Password (not your regular password) is used
3. No extra spaces or typos

### Still Having Issues?
1. Generate a new App Password
2. Update .env with the new password
3. Restart the backend
4. Try registering again

## Security Notes
- Never commit `.env` file to version control
- Keep your Gmail App Password confidential
- The App Password only works for mail, not for accessing your Google Account
