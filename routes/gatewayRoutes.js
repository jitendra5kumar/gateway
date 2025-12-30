const express = require('express');
const router = express.Router();
const { gatewayAuth } = require('../middleware/gatewayAuth');
const { createGatewayOrder, getGatewayOrder } = require('../controllers/gatewayController');

router.post('/order', gatewayAuth, createGatewayOrder);
router.get('/order/:id', gatewayAuth, getGatewayOrder);

module.exports = router;
