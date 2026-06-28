const asyncHandler = require('express-async-handler');
const Product = require('../models/product');
const cloudinary = require('../config/cloudinary');


// CREATE
const createProduct = asyncHandler(async (req, res) => {
    const { title, description, price, category, stock } = req.body;
    let imageUrl = '';
    if (req.file) {
        const result = await cloudinary.uploader.upload(req.file.path);
        imageUrl = result.secure_url;
    }

    const product = await Product.create({
        title,
        description,
        price,
        category,
        stock,
        image: imageUrl,
        seller: req.user._id,
    });
    res.status(201).json({ success: true, product });
});

// READ ALL (public)
const getAllProducts = asyncHandler(async (req, res) => {
    const products = await Product.find().populate('seller', 'name');
    res.json({ success: true, products });
});

// READ BY ID
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id).populate('seller', 'name');
    if (!product) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, product });
});

// SELLER'S PRODUCTS
const getMyProducts = asyncHandler(async (req, res) => {
    const products = await Product.find({ seller: req.user._id });
    res.json({ success: true, products });
});

// UPDATE
const updateProduct = asyncHandler(async (req, res) => {
    const product = await Product.findOne({ _id: req.params.id, seller: req.user._id });
    if (!product) return res.status(404).json({ success: false, message: 'Not found' });

    const updates = req.body;
    if (req.file) {
        const result = await cloudinary.uploader.upload(req.file.path);
        updates.image = result.secure_url;
    }
    Object.assign(product, updates);
    await product.save();
    res.json({ success: true, product });
});

// DELETE
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findOneAndDelete({ _id: req.params.id, seller: req.user._id });
    if (!product) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: 'Deleted' });
});

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    getMyProducts,
    updateProduct,
    deleteProduct,
};
