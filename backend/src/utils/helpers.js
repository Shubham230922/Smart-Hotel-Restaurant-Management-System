const jwt = require('jsonwebtoken');

exports.generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });

exports.sendResponse = (res, statusCode, success, message, data = {}) => {
  res.status(statusCode).json({ success, message, ...data });
};

exports.calculateGST = (amount, rate = 5) => parseFloat(((amount * rate) / 100).toFixed(2));
