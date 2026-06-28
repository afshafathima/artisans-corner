const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');

const createReview = asyncHandler(async (req, res) => {
    const { productId, rating, comment } = req.body;
    const review = await Review.create({
        user: req.user._id,
        product: productId,
        rating,
        comment,
    });
    res.status(201).json({ success: true, review });
});

const getProductReviews = asyncHandler(async (req, res) => {
    const reviews = await Review.find({ product: req.params.productId })
        .populate('user', 'name')
        .sort('-createdAt');
    res.json({ success: true, reviews });
});

module.exports = { createReview, getProductReviews };
