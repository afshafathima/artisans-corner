const express = require('express');
const router = express.Router();
const { createReview, getProductReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { createReviewValidator } = require('../validators/reviewValidator');

router.post('/', protect, createReviewValidator, createReview);
router.get('/product/:productId', getProductReviews);

module.exports = router;
