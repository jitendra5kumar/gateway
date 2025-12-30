const express = require('express');
const router = express.Router();
const { handleStripeWebhook, handleRazorpayWebhook } = require('../controllers/webhookController');

router.post('/stripe', handleStripeWebhook);
router.post('/razorpay', handleRazorpayWebhook);

module.exports = router;
