const asyncHandler = require('express-async-handler');
const Store = require('../models/store');
const cloudinary = require('../config/cloudinary');

const createStore = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    let logoUrl = '';
    if (req.file) {
        const result = await cloudinary.uploader.upload(req.file.path);
        logoUrl = result.secure_url;
    }
    const store = await Store.create({
        owner: req.user._id,
        name,
        description,
        logo: logoUrl,
    });
    res.status(201).json({ success: true, store });
});

const getMyStore = asyncHandler(async (req, res) => {
    const store = await Store.findOne({ owner: req.user._id });
    if (!store) return res.status(404).json({ success: false, message: 'No store' });
    res.json({ success: true, store });
});

module.exports = { createStore, getMyStore };
