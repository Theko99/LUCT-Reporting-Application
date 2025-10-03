// JWT auth utility
const jwt = require('jsonwebtoken');

exports.verifyToken = (token) => {
  try {
    return jwt.verify(token, 'your_jwt_secret');
  } catch (err) {
    return null;
  }
};
