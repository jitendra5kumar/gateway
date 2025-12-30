const crypto = require('crypto');

const generateApiKey = () => {
    return 'pk_live_' + crypto.randomBytes(12).toString('hex');
};

const generateSecretKey = () => {
    return 'sk_live_' + crypto.randomBytes(24).toString('hex');
};

const generateMerchantId = () => {
    return 'M_' + crypto.randomBytes(8).toString('hex').toUpperCase();
};

module.exports = { generateApiKey, generateSecretKey, generateMerchantId };
