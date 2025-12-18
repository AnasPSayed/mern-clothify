
const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { apply, create, list } = require('../controllers/couponController');

const router = express.Router();
router.post('/apply', apply);
router.get('/', protect, admin, list);
router.post('/', protect, admin, create);
module.exports = router;
