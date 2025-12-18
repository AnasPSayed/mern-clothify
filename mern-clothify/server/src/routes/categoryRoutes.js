
const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { list, create, update, remove } = require('../controllers/categoryController');

const router = express.Router();
router.get('/', list);
router.post('/', protect, admin, create);
router.put('/:id', protect, admin, update);
router.delete('/:id', protect, admin, remove);
module.exports = router;
