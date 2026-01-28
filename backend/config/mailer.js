const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendVerificationEmail = async (email, verificationCode) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Email Verification Code',
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
          <div style="background-color: white; padding: 30px; border-radius: 8px; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; margin-bottom: 20px;">Email Verification</h2>
            <p style="color: #666; font-size: 16px; margin-bottom: 20px;">
              Thank you for registering! Please use the verification code below to verify your email address.
            </p>
            <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; text-align: center; margin-bottom: 20px;">
              <p style="font-size: 28px; font-weight: bold; color: #007bff; margin: 0; letter-spacing: 5px;">
                ${verificationCode}
              </p>
            </div>
            <p style="color: #666; font-size: 14px; margin-bottom: 10px;">
              This code will expire in 10 minutes.
            </p>
            <p style="color: #999; font-size: 12px;">
              If you didn't request this email, please ignore it.
            </p>
          </div>
        </div>
      `
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log(`✓ Verification email sent to ${email}`);
      return { success: true, message: 'Email sent successfully' };
    } catch (emailError) {
      console.error('✗ Email sending failed:', emailError.message);
      
      // Check if it's an authentication error
      if (emailError.message.includes('Invalid login') || emailError.message.includes('Username and Password')) {
        console.error('⚠ Gmail authentication failed. Check your SMTP credentials in .env file.');
        console.error('⚠ Make sure you are using a Gmail App Password, not your regular password.');
        throw new Error('Gmail authentication failed. Please check your credentials in the .env file. Use your Gmail App Password, not your regular password.');
      }
      
      throw emailError;
    }
  } catch (error) {
    console.error('Error sending email:', error.message);
    throw error;
  }
};

module.exports = { sendVerificationEmail };

module.exports = { sendVerificationEmail };
