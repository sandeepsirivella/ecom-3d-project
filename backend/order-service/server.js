const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/orders')
  .then(() => {
    const PORT = process.env.PORT || 5003;
    app.listen(PORT, '0.0.0.0', () => console.log('Order Service Live on ' + PORT));
  })
  .catch(err => console.error('Order Service Mongo Error:', err));

app.post('/api/checkout', (req, res) => {
    res.json({ message: "Checkout endpoint ready" });
});
