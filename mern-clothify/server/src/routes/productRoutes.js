
const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { list, get, create, update, remove, review } = require('../controllers/productController');

const router = express.Router();

router.get('/', list);
router.get('/:id', get);
router.post('/', protect, admin, create);
router.put('/:id', protect, admin, update);
router.delete('/:id', protect, admin, remove);
router.post('/:id/reviews', protect, review);

module.exports = router;
