const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    merchantId: {
        type: String // Store the readable merchant ID (M_...)
    },
    amount: {
        type: Number, // In smallest currency unit (e.g., paise or cents)
        required: true
    },
    currency: {
        type: String,
        required: true,
        default: 'INR'
    },
    status: {
        type: String,
        required: true,
        default: 'pending', // pending, completed, failed, cancelled
    },
    description: {
        type: String
    },
    provider: {
        type: String // stripe, razorpay
    },
    providerOrderId: {
        type: String // The ID from the provider (pi_... or order_...)
    }
}, {
    timestamps: true
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
