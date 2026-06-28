require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const authRouter = require('./routers/authrouters');
const productRouter = require('./routers/productrouters');
const orderRouter = require('./routers/orderrouters');
const reviewRouter = require('./routers/reviewrouters');
const storeRouter = require('./routers/storerouters');
const analyticsRouter = require('./routers/analyticsrouters');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', orderRouter);
app.use('/api/reviews', reviewRouter);
app.use('/api/stores', storeRouter);
app.use('/api/analytics', analyticsRouter);

// Test route
app.get('/', (req, res) => {
  res.send("Artisan's Corner API Running");
});

// DB connection
mongoose
  .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 30000 })
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
