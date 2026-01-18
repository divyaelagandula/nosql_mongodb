const { getDb } = require('../utils/dbconnection');
const mongodb = require('mongodb');
class User {
    constructor(name, email, password, isAdmin = 'false', cart = []) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.isAdmin = isAdmin;
        this.cart = cart;
    }
    async createUser() {
        try {
            const db = getDb();
            const result = await db.collection('users').insertOne(this);
            return result;
        }
        catch (error) {
            console.error('Error saving product:', error);
            throw error;
        }
    }
    static async fetchByEmail(email) {
        try {
            const db = getDb();
            const user = await db.collection('users').findOne({ email: email });
            return user;
        }
        catch (error) {
            console.error('Error fetching user by email:', error);
            throw error;
        }

    }
    static async fetchById(productId) {
        try {
            const db = getDb();
            const user = await db.collection('users').findOne({ _id: new mongodb.ObjectId(productId) });
            return user;
        }
        catch (error) {
            console.error('Error fetching user by ID:', error);
            throw error;
        }

    }
    static async getcartproducts(userId) {
        try {
            const db = getDb();
            // 1. Get user cart
            const user = await db.collection('users').findOne(
                { _id: new mongodb.ObjectId(userId) }
            );
            if (!user || !user.cart || user.cart.length === 0) {
                return [];
            }
             const cart = user.cart;
            // 2. Get product details.with ids in cart
            const productIds = cart.map(item => item.productId);
            const products = await db
                .collection('products')
                .find({ _id: { $in: productIds } })
                .toArray();

            // 3. Merge quantity with products
            const cartProductsWithQuantity = products.map(product => {
                const cartItem = cart.find(
                    item => item.productId.toString() === product._id.toString()
                );

                return {
                    product: product,
                    quantity: cartItem.quantity
                };
            });

            return cartProductsWithQuantity;
        }
        catch (error) {
            console.error('Error fetching cart products:', error);
            throw error;
        }
    }
}
module.exports = User;