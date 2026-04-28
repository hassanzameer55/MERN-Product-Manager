import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// GET – fetch all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("GET Error:", err);
    res.status(500).json({ message: err.message });
  }
});

// POST – add a new product
router.post('/', async (req, res) => {
  console.log("POST Body:", req.body);
  const product = new Product(req.body);
  try {
    const saved = await product.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("POST Error:", err);
    res.status(400).json({ message: err.message });
  }
});

// PUT – update a product by ID
router.put('/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    console.error("PUT Error:", err);
    res.status(400).json({ message: err.message });
  }
});

// DELETE – remove a product by ID
router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error("DELETE Error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
