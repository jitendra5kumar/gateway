const mongoose = require('mongoose');

const rechargeSchema = mongoose.Schema({
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    utrNumber: {
        type: String,
        required: true,
        unique: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    paymentMethod: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'rejected'],
        default: 'pending'
    }
}, {
    timestamps: true
});

const Recharge = mongoose.model('Recharge', rechargeSchema);

module.exports = Recharge;
