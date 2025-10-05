const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

// Place order (customer only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'customer') return res.status(403).json({ msg: 'Only customers can place orders' });
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) return res.status(400).json({ msg: 'No items in order' });
    let total = 0;
    let seller = null;
    for (const it of items) {
      const product = await Product.findById(it.product);
      if (!product) return res.status(404).json({ msg: 'Product not found' });
      seller = product.seller;
      total += product.price * (it.quantity || 1);
    }
    const order = new Order({ customer: req.user.id, seller, items, totalAmount: total });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// Get all orders (admin only, not implemented)
// router.get('/', auth, ...)

// Get my orders (customer)
router.get('/my', auth, async (req, res) => {
  if (req.user.role !== 'customer') return res.status(403).json({ msg: 'Only customers can view their orders' });
  try {
    const orders = await Order.find({ customer: req.user.id }).populate('items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

// Get seller's orders (seller dashboard)
router.get('/seller', auth, async (req, res) => {
  if (req.user.role !== 'seller') return res.status(403).json({ msg: 'Only sellers can view their orders' });
  try {
    const orders = await Order.find({ seller: req.user.id }).populate('customer items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message || 'Server error' });
  }
});

module.exports = router;
