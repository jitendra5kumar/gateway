const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const User = require('../models/User');
const { processUPIRequest } = require('../utils/mockBank');
const { isValidVPA } = require('../utils/upiValidator');

// @desc    Get Public Order Details
// @route   GET /api/public/order/:id
// @access  Public
const getPublicOrder = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (!order) {
        res.status(404);
        throw new Error('Order not found');
    }

    if (order.status === 'completed') {
        res.status(400);
        throw new Error('Order already paid');
    }

    const merchant = await User.findById(order.user);

    res.json({
        amount: order.amount,
        currency: order.currency,
        description: order.description,
        merchantName: merchant ? merchant.name : 'Merchant',
        status: order.status
    });
});

// @desc    Process Public Payment (UPI/QR)
// @route   POST /api/public/pay
// @access  Public
const processPublicPayment = asyncHandler(async (req, res) => {
    const { orderId, method, vpa } = req.body; // method: 'upi_collect' or 'qr_generate'

    const order = await Order.findById(orderId);

    if (!order) {
        res.status(404);
        throw new Error('Order not found');
    }

    if (order.status === 'completed') {
        res.status(400);
        throw new Error('Order already paid');
    }

    if (method === 'upi_collect') {
        if (!isValidVPA(vpa)) {
            res.status(400);
            throw new Error('Invalid UPI ID');
        }

        try {
            const bankResponse = await processUPIRequest(vpa, order.amount);

            if (bankResponse.status === 'success') {
                order.status = 'completed';
                order.providerOrderId = bankResponse.transactionId;
                await order.save();

                await Payment.create({
                    order: order._id,
                    user: order.user,
                    transactionId: bankResponse.transactionId,
                    provider: 'upi_gateway',
                    amount: order.amount,
                    currency: order.currency,
                    status: 'success',
                    method: 'upi_collect',
                    rawResponse: bankResponse
                });

                res.json({
                    status: 'success',
                    transactionId: bankResponse.transactionId,
                    message: 'UPI Collect Request Approved'
                });
            } else {
                res.status(400).json({ status: 'failed', message: bankResponse.message });
            }
        } catch (error) {
            res.status(400).json({ status: 'failed', message: error.message });
        }

    } else if (method === 'qr_generate') {
        const upiString = `upi://pay?pa=paygate@bank&pn=PayGateMerchant&am=${(order.amount / 100).toFixed(2)}&cu=${order.currency.toUpperCase()}&tn=Order_${order._id}`;
        res.json({
            status: 'pending',
            qrString: upiString,
            message: 'QR Generated'
        });
    } else {
        res.status(400);
        throw new Error('Invalid Method');
    }
});

module.exports = { getPublicOrder, processPublicPayment };
