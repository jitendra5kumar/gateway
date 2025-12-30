const mongoose = require('mongoose');

const apiKeySchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    token: {
        type: String,
        required: true,
        unique: true
    },
    status: {
        type: String,
        enum: ['active', 'expired'],
        default: 'active'
    },
    expiresAt: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

const ApiKey = mongoose.model('ApiKey', apiKeySchema);

module.exports = ApiKey;
