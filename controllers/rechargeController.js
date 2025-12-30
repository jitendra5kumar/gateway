const Recharge = require('../models/Recharge');
const User = require('../models/User');

// Create a new recharge request
const createRecharge = async (req, res) => {
    try {
        const { orderId, utrNumber, amount, paymentMethod } = req.body;
        const recharge = await Recharge.create({
            orderId,
            utrNumber,
            amount,
            paymentMethod,
            userId: req.user._id,
        });
        res.status(201).json(recharge);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get user's recharge history with filters and pagination
const getMyRecharges = async (req, res) => {
    try {
        const { status, orderId, utrNumber, startDate, endDate, page = 1, limit = 10 } = req.query;

        const query = { userId: req.user._id };
        if (status) query.status = status;
        if (orderId) query.orderId = { $regex: orderId, $options: 'i' };
        if (utrNumber) query.utrNumber = { $regex: utrNumber, $options: 'i' };
        if (startDate && endDate) {
            query.createdAt = { $gte: new Date(startDate), $lte: new Date(endDate) };
        }

        const skip = (page - 1) * limit;
        const total = await Recharge.countDocuments(query);

        // Added stats
        const totalPending = await Recharge.countDocuments({ userId: req.user._id, status: 'pending' });
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const todayPending = await Recharge.countDocuments({
            userId: req.user._id,
            status: 'pending',
            createdAt: { $gte: startOfToday }
        });

        const recharges = await Recharge.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        res.json({
            recharges,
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
    createRecharge,
    getMyRecharges
};
