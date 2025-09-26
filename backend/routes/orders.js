const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, admin } = require('../middleware/auth');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Create payment intent (frontend will then confirm with card)
router.post('/create-payment-intent', protect, async (req, res) => {
  try {
    const { itemsPrice, shippingPrice, taxPrice } = req.body;
    const amount = Math.round((itemsPrice + shippingPrice + taxPrice) * 100);
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      metadata: { integration_check: 'accept_a_payment' }
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Create an order after successful payment
router.post('/', protect, async (req, res) => {
  try {
    const order = new Order({ ...req.body, user: req.user._id });
    const saved = await order.save();
    res.json(saved);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get user's orders
router.get('/myorders', protect, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// Admin: get all orders
router.get('/', protect, admin, async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
});

// Update order status
router.put('/:id/status', protect, admin, async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.status = status;
  if (status === 'delivered') { order.isDelivered = true; order.deliveredAt = Date.now(); }
  await order.save();
  res.json(order);
});
// Get single order by ID
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    // Ensure only owner or admin can view
    if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Not authorized to view this order' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
