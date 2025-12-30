const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema({
    order: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Order'
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    transactionId: {
        type: String,
        required: true
    },
    provider: {
        type: String,
        required: true, // stripe, razorpay
    },
    amount: {
        type: Number,
        required: true
    },
    currency: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true, // success, failed, pending
    },
    method: {
        type: String, // card, upi_collect, qr_scan
    },
    vpa: {
        type: String // Store UPI ID if applicable
    },
    rawResponse: {
        type: Object // Store full provider response for debugging
    }
}, {
    timestamps: true
});

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;
