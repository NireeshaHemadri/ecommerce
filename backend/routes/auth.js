const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const passport = require('passport');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const sendEmail = require('../utils/sendEmail');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};

// Register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const user = await User.create({ name, email, password });
    res.json({ token: generateToken(user._id), user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (err) { res.status(500).json({ message: 'Server error', error: err.message }); }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ token: generateToken(user._id), user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Profile
router.get('/profile', protect, async (req, res) => {
  res.json(req.user);
});

router.put('/profile', protect, async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { name, email, password, avatar, cart } = req.body;
  user.name = name || user.name;
  user.email = email || user.email;
  if (password) user.password = password;
  if (avatar) user.avatar = avatar;
  if (cart) user.cart = cart; // save cart from frontend
  await user.save();
  res.json({ message: 'Profile updated' });
});

// Forgot password (email a token link — in prod save hashed token+expiry in DB)
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'No user with that email' });
  const resetToken = crypto.randomBytes(20).toString('hex');
  // In production: save hashed token & expiry in user doc; here we email raw token for demo only
  const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
  await sendEmail({ to: user.email, subject: 'Password reset', text: `Reset: ${resetUrl}` });
  res.json({ message: 'Email sent (in production save token & expiry)' });
});

// Google OAuth start
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google OAuth callback
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: `${process.env.CLIENT_URL}/login` }), async (req, res) => {
  // Passport put user into req.user
  const token = generateToken(req.user._id);
  // Redirect to client with token (frontend should read token param and store)
  const redirectUrl = `${process.env.CLIENT_URL}/?token=${token}`;
  res.redirect(redirectUrl);
});

module.exports = router;
