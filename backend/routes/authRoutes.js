const express = require('express');
const router = express.Router();
const { login, register, getUsers } = require('../controllers/authController');

// LOGIN route
router.post('/login', login);

// REGISTER route
router.post('/register', register);

// FETCH ALL USERS route
router.get('/users', getUsers);

module.exports = router;
