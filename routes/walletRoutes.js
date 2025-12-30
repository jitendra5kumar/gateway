const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
    generateToken,
    getTokenHistory,
    requestWithdrawal,
    getWithdrawalHistory
} = require('../controllers/walletController');

router.post('/token', protect, generateToken);
router.get('/token-history', protect, getTokenHistory);
router.post('/withdraw', protect, requestWithdrawal);
router.get('/withdraw-history', protect, getWithdrawalHistory);

module.exports = router;
