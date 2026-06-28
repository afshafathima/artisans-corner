const asyncHandler = require('express-async-handler');
const Order = require('../models/order');
const Product = require('../models/product');

const getVendorAnalytics = asyncHandler(async (req, res) => {
    const products = await Product.find({ seller: req.user._id }).select('_id price');
    const productIds = products.map(p => p._id);

    const stats = await Order.aggregate([
        { $unwind: '$items' },
        { $match: { 'items.product': { $in: productIds } } },
        {
            $group: {
                _id: null,
                totalRevenue: {
                    $sum: { $multiply: ['$items.price', '$items.quantity'] }
                },
                totalOrders: { $sum: 1 }
            }
        }
    ]);

    res.json({ success: true, analytics: stats[0] || { totalRevenue: 0, totalOrders: 0 } });
});

module.exports = { getVendorAnalytics };
