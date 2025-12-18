
const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { place, mine, all, updateStatus } = require('../controllers/orderController');

const router = express.Router();
router.post('/', protect, place);
router.get('/mine', protect, mine);
router.get('/', protect, admin, all);
router.put('/:id/status', protect, admin, updateStatus);
module.exports = router;
