const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Payment = require('../models/Payment');
const { processUPIRequest } = require('../utils/mockBank');
const { isValidVPA } = require('../utils/upiValidator');

// @desc    Process UPI Payment (Internal)
// @route   POST /api/payment/process
// @access  Private
const processPayment = asyncHandler(async (req, res) => {
    const { amount, currency, method, vpa } = req.body; // method: 'upi_collect' or 'qr_generate'

    if (!amount || !currency || !method) {
        res.status(400);
        throw new Error('Please provide amount, currency, and method');
    }

    // Create Order
    const order = await Order.create({
        user: req.user?._id, // Might be null if public? This controller is protected though.
        amount,
        currency,
        status: 'pending',
        provider: 'upi_gateway',
        description: `Payment via ${method.toUpperCase()}`
    });

    if (method === 'upi_collect') {
        if (!isValidVPA(vpa)) {
            res.status(400);
            throw new Error('Invalid UPI ID');
        }

        try {
            const bankResponse = await processUPIRequest(vpa, amount);

            if (bankResponse.status === 'success') {
                order.status = 'completed';
                order.providerOrderId = bankResponse.transactionId;
                await order.save();

                await Payment.create({
                    order: order._id,
                    user: req.user._id,
                    transactionId: bankResponse.transactionId,
                    provider: 'upi_gateway',
                    amount,
                    currency,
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
                order.status = 'failed';
                await order.save();
                res.status(400).json({ status: 'failed', message: bankResponse.message });
            }

        } catch (error) {
            order.status = 'failed';
            await order.save();
            res.status(400).json({ status: 'failed', message: error.message });
        }

    } else if (method === 'qr_generate') {
        // Generate QR String for frontend to render
        // Standard UPI String format: upi://pay?pa=MERCHANT_VPA&pn=MERCHANT_NAME&am=AMOUNT&cu=CURRENCY&tn=NOTE
        // detailed mapping needed usually, using mock values
        const upiString = `upi://pay?pa=paygate@bank&pn=PayGateMerchant&am=${(amount / 100).toFixed(2)}&cu=${currency.toUpperCase()}&tn=Order_${order._id}`;

        // For QR, we don't mark as success yet. Frontend must poll or Mock Bank callback needed.
        // For this demo, we'll return the string and frontend can simulate "I scanned it" -> verify.

        res.json({
            status: 'pending',
            qrString: upiString,
            orderId: order._id,
            message: 'QR Code Generated. Scan to Pay.'
        });
    } else {
        res.status(400);
        throw new Error('Invalid Payment Method');
    }
});

// @desc    Verify QR Payment (Simulated)
// @route   POST /api/payment/verify
// @access  Private
const verifyPayment = asyncHandler(async (req, res) => {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
        res.status(404);
        throw new Error('Order not found');
    }

    if (order.status === 'completed') {
        return res.json({ status: 'success', message: 'Payment already completed' });
    }

    // Simulate Success for Demo
    order.status = 'completed';
    const txnId = 'QR_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    order.providerOrderId = txnId;
    await order.save();

    await Payment.create({
        order: order._id,
        user: req.user._id,
        transactionId: txnId,
        provider: 'upi_gateway',
        amount: order.amount,
        currency: order.currency,
        status: 'success',
        method: 'qr_scan',
        rawResponse: { status: 'simulated_success' }
    });

    res.json({ status: 'success', message: 'QR Payment Verified' });
});

// @desc    Get User Transactions
// @route   GET /api/payment/transactions
// @access  Private
const getUserTransactions = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
});

module.exports = {
    processPayment,
    verifyPayment,
    getUserTransactions
};
