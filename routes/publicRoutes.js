const express = require('express');
const router = express.Router();
const { getPublicOrder, processPublicPayment } = require('../controllers/publicController');

router.get('/order/:id', getPublicOrder);
router.post('/pay', processPublicPayment);

module.exports = router;
