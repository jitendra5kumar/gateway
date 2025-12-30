const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    isAdmin: {
        type: Boolean,
        required: true,
        default: false
    },
    merchantId: {
        type: String,
        unique: true
    },
    publicKey: {
        type: String,
        unique: true
    },
    secretKey: {
        type: String,
        select: false // Do not return by default
    },
    walletBalance: {
        type: Number,
        default: 0
    },
    twoFactorEnabled: {
        type: Boolean,
        default: false
    },
    notificationSettings: {
        email: { type: Boolean, default: true },
        push: { type: Boolean, default: true }
    }
}, {
    timestamps: true
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Encrypt password using bcrypt
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        next();
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model('User', userSchema);

module.exports = User;
