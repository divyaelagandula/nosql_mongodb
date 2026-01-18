const { getDb } = require('../utils/dbconnection');
const mongodb = require('mongodb');
class Product {
    constructor(title, price, imageUrl, description,userId,idtobeupdate=null) {
        this.title = title;
        this.price = price;
        this.imageUrl = imageUrl;
        this.description = description;
        this.idtobeupdate = idtobeupdate;
        this.userId = userId;
    }
    async save() {
        try {
            const db = getDb();
            const result = await db.collection('products').insertOne({title: this.title, price: this.price, imageUrl: this.imageUrl, description: this.description, userId: this.userId});
            return result;
        }
        catch (error) {
            console.error('Error saving product:', error);
            throw error;
        }
    }
    static async fetchAll() {
        try {
            const db = getDb();
            const products = await db.collection('products').find().toArray();
            return products;
        }
        catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    } 
    static async fetchById(productId) {
        try{
            const db = getDb();
            const product = await db.collection('products').findOne({_id: new mongodb.ObjectId(productId)});
            return product;
        }
        catch (error) {
            console.error('Error fetching product by ID:', error);
            throw error;
        }   

    }  
     async updateone() {
        try {
            const db = getDb();
            console.log('id wants tobe updated:', this.idtobeupdate);
            const result = await db.collection('products').updateOne(
                { _id: new mongodb.ObjectId(this.idtobeupdate) },
                { $set: { title: this.title, price: this.price, imageUrl: this.imageUrl, description: this.description } }
            );
            return result;
        }
        catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
    }
}
module.exports = Product;