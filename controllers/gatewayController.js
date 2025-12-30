const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');

// @desc    Create Order (External Merchant)
// @route   POST /api/gateway/order
// @access  Public (Protected by API Key)
const createGatewayOrder = asyncHandler(async (req, res) => {
    const { amount, currency, description, returnUrl } = req.body;

    if (!amount || !currency) {
        res.status(400);
        throw new Error('Please provide amount and currency');
    }

    const order = await Order.create({
        user: req.merchant._id,
        amount,
        currency,
        status: 'pending',
        provider: 'internal_gateway',
        description: description || `Merchant Order`,
        merchantId: req.merchant.merchantId // Use explicit merchant ID tracking
    });

    res.json({
        orderId: order._id,
        paymentUrl: `${process.env.CLIENT_URL}/pay/${order._id}`, // Hosted Payment Page URL
        status: order.status
    });
});

// @desc    Get Order Status
// @route   GET /api/gateway/order/:id
// @access  Public (Protected by API Key)
const getGatewayOrder = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error('Order not found');
    }

    // Ensure this order belongs to the requesting merchant
    if (order.user.toString() !== req.merchant._id.toString()) {
        res.status(403);
        throw new Error('Access Denied');
    }

    res.json({
        orderId: order._id,
        status: order.status,
        amount: order.amount,
        currency: order.currency
    });
});

module.exports = { createGatewayOrder, getGatewayOrder };
