const express = require('express');
const router = express.Router();

// Correct controller import
const { register, login } = require('../controllers/authcontrollers');

// Correct validators import
const { registerValidator, loginValidator } = require('../validators/authvalidators');

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);

module.exports = router;
