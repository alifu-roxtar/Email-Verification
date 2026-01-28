const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { sendVerificationEmail } = require('../config/mailer');

const generateVerificationCode = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    let user = await User.findOne({ email });
    if (user && user.isVerified) {
      return res.status(400).json({ message: 'User already registered and verified' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationCode = generateVerificationCode();
    const codeExpiresAt = new Date(Date.now() + parseInt(process.env.VERIFICATION_CODE_EXPIRY));

    if (user) {
      // Update existing unverified user
      user.password = hashedPassword;
      user.verificationCode = verificationCode;
      user.codeExpiresAt = codeExpiresAt;
    } else {
      // Create new user
      user = new User({
        email,
        password: hashedPassword,
        verificationCode,
        codeExpiresAt
      });
    }

    await user.save();

    // Send verification email
    try {
      await sendVerificationEmail(email, verificationCode);
    } catch (emailError) {
      // Even if email fails, don't fail the registration
      // Just log and return error message about email
      console.error('Failed to send verification email:', emailError.message);
      return res.status(500).json({ 
        message: emailError.message || 'Failed to send verification email. Please check your email credentials.',
        success: false
      });
    }

    res.status(201).json({
      message: 'Registration successful. Check your email for verification code.',
      email
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { email, verificationCode } = req.body;

    if (!email || !verificationCode) {
      return res.status(400).json({ message: 'Email and verification code are required' });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'User already verified' });
    }

    if (new Date() > user.codeExpiresAt) {
      return res.status(400).json({ message: 'Verification code expired' });
    }

    if (user.verificationCode !== verificationCode) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    user.isVerified = true;
    user.verificationCode = null;
    user.codeExpiresAt = null;
    await user.save();

    res.status(200).json({
      message: 'Email verified successfully',
      email: user.email
    });
  } catch (error) {
    console.error('Email verification error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (!user.isVerified) {
      return res.status(401).json({ message: 'Please verify your email first' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      user: {
        email: user.email,
        isVerified: user.isVerified
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.resendCode = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'User already verified' });
    }

    const verificationCode = generateVerificationCode();
    const codeExpiresAt = new Date(Date.now() + parseInt(process.env.VERIFICATION_CODE_EXPIRY));

    user.verificationCode = verificationCode;
    user.codeExpiresAt = codeExpiresAt;
    await user.save();

    await sendVerificationEmail(email, verificationCode);

    res.status(200).json({ message: 'Verification code resent to email' });
  } catch (error) {
    console.error('Resend code error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
