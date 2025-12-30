const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const {
    getAdminDashboard,
    getAllPayments,
    getAllRecharges,
    updateRechargeStatus,
    getAllWithdrawals,
    updateWithdrawalStatus
} = require('../controllers/adminController');

router.get('/dashboard', protect, admin, getAdminDashboard);
router.get('/payments', protect, admin, getAllPayments);
router.get('/recharges', protect, admin, getAllRecharges);
router.put('/recharges/:id', protect, admin, updateRechargeStatus);
router.get('/withdrawals', protect, admin, getAllWithdrawals);
router.put('/withdrawals/:id', protect, admin, updateWithdrawalStatus);

module.exports = router;
