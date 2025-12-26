const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors()); app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(() => {
    app.listen(5001, '0.0.0.0', () => console.log("Auth Live"));
}).catch(err => console.error(err));
