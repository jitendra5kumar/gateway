const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createRecharge, getMyRecharges } = require('../controllers/rechargeController');

router.post('/', protect, createRecharge);
router.get('/', protect, getMyRecharges);

module.exports = router;
