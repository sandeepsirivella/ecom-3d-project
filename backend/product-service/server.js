const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const UPLOAD_DIR = '/app/uploads';

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(UPLOAD_DIR));

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

const Product = mongoose.model('Product', new mongoose.Schema({
  name: String, price: Number, category: String, description: String, modelUrl: String
}));

app.post('/api/products', upload.single('model'), async (req, res) => {
  const product = new Product({ ...req.body, modelUrl: `/uploads/${req.file.filename}` });
  await product.save();
  res.status(201).json(product);
});

app.get('/api/products', async (req, res) => {
  res.json(await Product.find());
});

// NEW: Route to get a single product
app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    res.json(product);
  } catch (err) {
    res.status(404).json({ message: "Product not found" });
  }
});

mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo:27017/products')
  .then(() => app.listen(5002, '0.0.0.0', () => console.log("Product Service running")));
