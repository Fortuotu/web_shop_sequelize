const Product = require('../../models/product');

class adminController {

    // POST /admin/product/add
    // curl -X POST http://localhost:3000/admin/product/add -d "title=Football" -d "price=69" -d "imageUrl=http://localhost/football.png" -d "description=football to play with"
    async addProduct(req, res) {
        const product = await Product.create({
            title: req.body.title,
            price: req.body.price,
            imageUrl: req.body.imageUrl,
            description: req.body.description,
            userId: req.user.id
        });
        res.status(201).json({
            message: "Product created successfully",
            productId: product.id
        });
    }

    // PUT /admin/product/update/:productId
    // curl -X PUT http://localhost:3000/admin/product/update/1 -d "title=New Football" -d "price=79"
    async updateProduct(req, res) {
        const productId = req.params.productId;
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        
        if (req.body.title) {
            product.title = req.body.title;
        }
        if (req.body.price) {
            product.price = req.body.price;
        }
        if (req.body.imageUrl) {
            product.imageUrl = req.body.imageUrl;
        }
        if (req.body.description) {
            product.description = req.body.description;
        }

        await product.save();
        res.status(200).json({ message: "Product updated successfully" });
    }

    // DELETE /admin/product/delete/:productId
    // curl -X DELETE http://localhost:3000/admin/product/delete/1
    async deleteProduct(req, res) {
        const productId = req.params.productId;
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        await product.destroy();
        res.status(200).json({ message: "Product deleted successfully" });
    }
}

module.exports = new adminController();