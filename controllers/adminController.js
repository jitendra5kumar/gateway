const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const Recharge = require('../models/Recharge');
const Withdrawal = require('../models/Withdrawal');

// @desc    Get Admin Dashboard Stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getAdminDashboard = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalPayments = await Payment.countDocuments();

    const successfulPayments = await Payment.aggregate([
        { $match: { status: 'success' } },
        {
            $group: {
                _id: null,
                totalAmount: { $sum: '$amount' }, // Amount in smallest unit
                count: { $sum: 1 }
            }
        }
    ]);

    const totalRevenue = successfulPayments.length > 0 ? successfulPayments[0].totalAmount : 0;

    res.json({
        totalUsers,
        totalOrders,
        totalPayments,
        totalRevenue: totalRevenue / 100, // Convert to major unit (approx, assuming consistency)
        transactionCount: successfulPayments.length > 0 ? successfulPayments[0].count : 0
    });
});

// @desc    Get All Payments
// @route   GET /api/admin/payments
// @access  Private/Admin
const getAllPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({})
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
    res.json(payments);
});

// @desc    Get All Recharges
// @route   GET /api/admin/recharges
// @access  Private/Admin
const getAllRecharges = asyncHandler(async (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;

    const skip = (page - 1) * limit;
    const total = await Recharge.countDocuments(query);
    const recharges = await Recharge.find(query)
        .populate('userId', 'name email merchantId')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit));

    res.json({
        recharges,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        total
    });
});

// @desc    Approve/Reject Recharge
// @route   PUT /api/admin/recharges/:id
// @access  Private/Admin
const updateRechargeStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const recharge = await Recharge.findById(req.params.id);

    if (!recharge) {
        res.status(404);
        throw new Error('Recharge not found');
    }

    if (recharge.status !== 'pending') {
        res.status(400);
        throw new Error('Recharge already processed');
    }

    recharge.status = status;
    await recharge.save();

    if (status === 'completed') {
        const user = await User.findById(recharge.userId);
        user.walletBalance += recharge.amount;
        await user.save();
    }

    res.json(recharge);
});

// @desc    Get All Withdrawals
// @route   GET /api/admin/withdrawals
// @access  Private/Admin
const getAllWithdrawals = asyncHandler(async (req, res) => {
    const withdrawals = await Withdrawal.find({})
        .populate('userId', 'name email')
        .populate('bankId')
        .sort({ createdAt: -1 });
    res.json(withdrawals);
});

// @desc    Approve/Reject Withdrawal
// @route   PUT /api/admin/withdrawals/:id
// @access  Private/Admin
const updateWithdrawalStatus = asyncHandler(async (req, res) => {
    const { status, adminRemark } = req.body;
    const withdrawal = await Withdrawal.findById(req.params.id);

    if (!withdrawal) {
        res.status(404);
        throw new Error('Withdrawal not found');
    }

    if (withdrawal.status !== 'pending') {
        res.status(400);
        throw new Error('Withdrawal already processed');
    }

    withdrawal.status = status;
    withdrawal.adminRemark = adminRemark;
    await withdrawal.save();

    if (status === 'rejected') {
        const user = await User.findById(withdrawal.userId);
        user.walletBalance += withdrawal.amount; // Refund balance
        await user.save();
    }

    res.json(withdrawal);
});

module.exports = {
    getAdminDashboard,
    getAllPayments,
    getAllRecharges,
    updateRechargeStatus,
    getAllWithdrawals,
    updateWithdrawalStatus
};
