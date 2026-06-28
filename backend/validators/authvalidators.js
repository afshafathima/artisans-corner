// backend/validators/authvalidators.js
exports.registerValidator = (req, res, next) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'All fields required' });
    }
    next();
};

exports.loginValidator = (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email & password required' });
    }
    next();
};
