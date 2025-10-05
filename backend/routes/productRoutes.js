const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const router = express.Router();

// Add product (seller only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'seller') return res.status(403).json({ msg: 'Only sellers can add products' });
  try {
    const { name, description, price, category, stock, image } = req.body;
    if (!name || !price) return res.status(400).json({ msg: 'Name and price are required' });
    const product = new Product({ seller: req.user.id, name, description, price, category, stock, image });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().populate('seller', 'name email');
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// Get products by seller (seller dashboard)
router.get('/mine', auth, async (req, res) => {
  if (req.user.role !== 'seller') return res.status(403).json({ msg: 'Only sellers can view their products' });
  try {
    const products = await Product.find({ seller: req.user.id });
    res.json(products);
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// Delete product (seller only)
router.delete('/:id', auth, async (req, res) => {
  if (req.user.role !== 'seller') return res.status(403).json({ msg: 'Only sellers can delete products' });
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, seller: req.user.id });
    if (!product) return res.status(404).json({ msg: 'Product not found or not yours' });
    res.json({ msg: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

module.exports = router;
