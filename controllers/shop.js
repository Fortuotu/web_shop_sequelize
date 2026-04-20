const Product = require('../models/product');

class ShopController {

    // GET /cart
    // curl -X GET http://localhost:3000/cart
    async getCart(req, res) {
        const cart = await req.user.getCart();
        const products = await cart.getProducts();
        res.status(201).json({ products: products });
    }

    // POST /cart
    // curl -X POST http://localhost:3000/cart -d "productId=1"
    async addToCart(req, res) {
        const productId = req.body.productId;
        const cart = await req.user.getCart();
        const cartProducts = await cart.getProducts({ where: { id: productId } });

        let product;
        let newQuantity = 1;

        if (cartProducts.length > 0) {
            product = cartProducts[0];
            newQuantity = product.cartItem.quantity + 1;
        } else {
            product = await Product.findByPk(productId);
        }

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        await cart.addProduct(product, { through: { quantity: newQuantity } });

        res.status(200).json({ message: 'Product added to cart successfully' });
    }

    // POST /cart/delete-item
    // curl -X POST http://localhost:3000/cart/delete-item -d "productId=1"
    async deleteFromCart(req, res) {
        const productId = req.body.productId;
        const cart = await req.user.getCart();
        const cartProducts = await cart.getProducts({ where: { id: productId } });

        if (cartProducts.length === 0) {
            return res.status(404).json({ message: 'Product is not in cart' });
        }

        const product = cartProducts[0];
        await cart.removeProduct(product);

        res.status(200).json({ message: 'Product removed from cart successfully' });
    }

    // POST /cart/checkout
    // curl -X POST http://localhost:3000/cart/checkout
    async checkout(req, res) {
        const cart = await req.user.getCart();
        const products = await cart.getProducts();

        if (products.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        const order = await req.user.createOrder();

        const orderProducts = products.map(product => {
            product.orderItem = { quantity: product.cartItem.quantity };
            return product;
        });

        await order.addProducts(orderProducts);
        await cart.setProducts([]);

        res.status(200).json({ message: 'Checkout successful' });
    }

    async getOrders(req, res) {
        const orders = await req.user.getOrders({ include: ['products'] });
        res.status(200).json({ orders: orders });
    }
}

module.exports = new ShopController();