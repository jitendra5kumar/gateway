const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    processPayment,
    verifyPayment,
    getUserTransactions
} = require('../controllers/paymentController');

router.post('/process', protect, processPayment);
router.post('/verify', protect, verifyPayment);
router.get('/transactions', protect, getUserTransactions);

module.exports = router;
