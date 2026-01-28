const express = require('express');
const router = express.Router();
const {
  register,
  verifyEmail,
  login,
  resendCode
} = require('../controllers/authController');

router.post('/register', register);
router.post('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/resend-code', resendCode);

module.exports = router;
