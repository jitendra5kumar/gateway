const Withdrawal = require('../models/Withdrawal');
const ApiKey = require('../models/ApiKey');
const User = require('../models/User');
const crypto = require('crypto');

const generateToken = async (req, res) => {
    try {
        const token = crypto.randomBytes(32).toString('hex');
        const expiresAt = new Date();
        expiresAt.setMonth(expiresAt.getMonth() + 1); // 1 month expiry

        const apiKey = await ApiKey.create({
            userId: req.user._id,
            token,
            expiresAt
        });

        res.status(201).json(apiKey);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getTokenHistory = async (req, res) => {
    try {
        const history = await ApiKey.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(history);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const requestWithdrawal = async (req, res) => {
    try {
        const { amount, bankId } = req.body;

        const user = await User.findById(req.user._id);
        if (user.walletBalance < amount) {
            return res.status(400).json({ message: 'Insufficient balance' });
        }

        const withdrawal = await Withdrawal.create({
            userId: req.user._id,
            amount,
            bankId
        });

        // Deduct balance (or keep it as pending and subtract later on approval)
        // Usually it's better to deduct and hold
        user.walletBalance -= amount;
        await user.save();

        res.status(201).json(withdrawal);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getWithdrawalHistory = async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        const query = { userId: req.user._id };
        if (status) query.status = status;

        const skip = (page - 1) * limit;
        const total = await Withdrawal.countDocuments(query);

        // Added stats
        const totalPending = await Withdrawal.countDocuments({ userId: req.user._id, status: 'pending' });
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const todayPending = await Withdrawal.countDocuments({
            userId: req.user._id,
            status: 'pending',
            createdAt: { $gte: startOfToday }
        });

        const withdrawals = await Withdrawal.find(query)
            .populate('bankId')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.json({
            withdrawals,
            page: parseInt(page),
            pages: Math.ceil(total / limit),
            total,
            totalPending,
            todayPending
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    generateToken,
    getTokenHistory,
    requestWithdrawal,
    getWithdrawalHistory
};
