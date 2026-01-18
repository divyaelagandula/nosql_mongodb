const product_collection=require('../models/product');
const mongodb=require('mongodb');
const {getDb}=require('../utils/dbconnection');
const addproduct=async (req,res)=>{
    try{
        console.log('Request Body:', req.body);
        const { title, price, imageUrl, description } = req.body;
        const product=new product_collection(title,price,imageUrl,description,req.user._id);
        const result=await product.save();
        console.log('Product added successfully:',result);
        res.status(201).json({message:'Product added successfully'});
    }
    catch(error){
        console.error('Error adding product:',error);
        res.status(500).json({message:'An error occurred while adding the product.'});
    }

}
const getProducts=async (req,res)=>{
    try{
        const products=await product_collection.fetchAll();
        console.log('Fetched products:',products);
        res.status(200).json({data:products});
    }
    catch(error){
        console.error('Error fetching products:',error);
        res.status(500).json({message:'An error occurred while fetching the products.'});
    }
}
const getProductById=async (req,res)=>{
    try{
        const productId=req.params.id;
        const product=await product_collection.fetchById(productId);
        
        if(!product){
            return  res.status(404).json({message:'Product not found'});
        }
        console.log('Fetched product:',product);
        res.status(200).json({data:product});
    }
    catch(error){
        console.error('Error fetching product by ID:',error);
        res.status(500).json({message:'An error occurred while fetching the product.'});
    }
}  
const updateProduct=async (req,res)=>{
    try{
        const productId=req.params.id;
        console.log(productId);
        const { title, price, imageUrl, description } = req.body;
        const obj=new product_collection(title,price,imageUrl,description,req.user._id,productId);
        const result=await obj.updateone();
        console.log('Product updated successfully:',result);
        res.status(200).json({message:'Product updated successfully'});
    }
    catch(error){
        console.error('Error updating product:',error);
        res.status(500).json({message:'An error occurred while updating the product.'});
    }
   
}
const deleteProduct=async (req,res)=>{
    try{
        const productId=req.params.id;
        const db=getDb();
        const result=await db.collection('products').deleteOne({_id:new mongodb.ObjectId(productId)});
        console.log('Product deleted successfully:',result);
        res.status(200).json({message:'Product deleted successfully'});
    }
    catch(error){
        console.error('Error deleting product:',error);
        res.status(500).json({message:'An error occurred while deleting the product.'});
    }
}

module.exports={addproduct, getProducts, getProductById,updateProduct,deleteProduct};