exports.createProductValidator = (req, res, next) => {
    const { title, description, price } = req.body;
    if (!title || !description || price == null) {
        return res.status(400).json({ success: false, message: 'Missing product fields' });
    }
    next();
};
exports.createProductValidator = (req, res, next) => {
    const { title, description, price } = req.body;
    if (!title || !description || price == null) {
        return res.status(400).json({ success: false, message: 'Missing product fields' });
    }
    next();
};

exports.updateProductValidator = (req, res, next) => {
    // Pass‑through for now – add stricter checks later if needed.
    next();
};
