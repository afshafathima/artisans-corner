const asyncHandler = require('express-async-handler');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/order');

// Create payment intent
const createPaymentIntent = asyncHandler(async (req, res) => {
    const { amount } = req.body; // amount in cents
    const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: 'usd',
        automatic_payment_methods: { enabled: true },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
});

// Create order after payment succeeded
const createOrder = asyncHandler(async (req, res) => {
    const { items, totalAmount, paymentIntentId } = req.body;
    const order = await Order.create({
        buyer: req.user._id,
        items,
        totalAmount,
        paymentIntentId,
        status: 'paid',
    });
    res.status(201).json({ success: true, order });
});

// Get logged‑in user's orders
const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ buyer: req.user._id })
        .populate('items.product', 'title price image')
        .sort('-createdAt');
    res.json({ success: true, orders });
});

module.exports = { createPaymentIntent, createOrder, getMyOrders };
