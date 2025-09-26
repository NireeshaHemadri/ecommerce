const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

// Get products with search, filter & pagination
router.get('/', async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 12;
    const keyword = req.query.search ? { name: { $regex: req.query.search, $options: 'i' } } : {};
    const category = req.query.category ? { category: req.query.category } : {};
    const priceFilter = {};
    if (req.query.minPrice) priceFilter.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) priceFilter.$lte = Number(req.query.maxPrice);
    const price = req.query.minPrice || req.query.maxPrice ? { price: priceFilter } : {};

    const filter = { ...keyword, ...category, ...price };
    const count = await Product.countDocuments(filter);
    const products = await Product.find(filter).skip((page - 1) * limit).limit(limit).sort({ createdAt: -1 });
    res.json({ products, page, pages: Math.ceil(count / limit) });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get product by id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Admin create product
router.post('/', protect, admin, async (req, res) => {
  try {
    const p = new Product(req.body);
    const saved = await p.save();
    res.json(saved);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Admin update
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Admin delete
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product removed' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Add review
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    const { rating, comment } = req.body;
    product.reviews.push({ name: req.user.name, rating, comment, user: req.user._id });
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((acc, r) => acc + r.rating, 0) / product.reviews.length;
    await product.save();
    res.json({ message: 'Review added' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
