const express = require('express');
const router = express.Router();
const adminController = require('../../controllers/admin/product');

router.post('/product/add', adminController.addProduct);
router.put('/product/update/:productId', adminController.updateProduct);
router.delete('/product/delete/:productId', adminController.deleteProduct);

module.exports = router;