const Product = require('../models/product');

class ProductController {

    // GET /products
    // curl -X GET http://localhost:3000/products
    async getAllProducts(req, res) {
        const products = await Product.findAll();
        res.status(200).json(products);
    }

    // GET /products/:productId
    // curl -X GET http://localhost:3000/products/1
    async getProductById(req, res) {
        const productId = req.params.productId;
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    }
}

module.exports = new ProductController();
