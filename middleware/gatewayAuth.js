const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const gatewayAuth = asyncHandler(async (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
        res.status(401);
        throw new Error('API Key missing');
    }

    // Find user by secretKey (in a real app, hash this search or cache it)
    const merchant = await User.findOne({ secretKey: apiKey });

    if (!merchant) {
        res.status(401);
        throw new Error('Invalid API Key');
    }

    req.merchant = merchant;
    next();
});

module.exports = { gatewayAuth };
