const express = require('express');
const router = express.Router();
const shopController = require('../controllers/shop');

router.get('/cart', shopController.getCart);
router.post('/cart', shopController.addToCart);
router.post('/cart/delete-item', shopController.deleteFromCart);

module.exports = router;