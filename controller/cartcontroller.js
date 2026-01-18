const { get } = require('../routes/productRoutes');
const {getDb}=require('../utils/dbconnection');
const product_collection=require('../models/product');
const user_collection=require('../models/user');
const { ObjectId } = require('mongodb');

const addtocart=async (req,res)=>{
    try{
        const productId=req.body.productId;//string=>'696b4d5150ed8f240095dcc8'
        const userId=req.user._id;//objectId=>ObjectId('696b4d5150ed8f240095dcc8')
        console.log('Adding to cart - User ID:', userId, 'Product ID:', productId);
        const usercart=req.user.cart || [];//array of objects
        const index=usercart.findIndex(item=>item.productId.toString()===productId);
        console.log('Current cart before addition:', usercart,'index',index);
        if(index>=0){
            usercart[index].quantity+=1;
        }
        else{
            const id=new ObjectId(productId);
            usercart.push({productId:id,quantity:1});
        }
        const db=getDb();
        console.log('Updated cart after addition:', usercart);
        await db.collection('users').updateOne(
            {_id:userId},
            {$set:{cart:usercart}}
        );
        res.status(200).json({message:'Product added to cart successfully'});
    }
    catch(error){
        console.error('Error adding product to cart:',error);
        res.status(500).json({message:'An error occurred while adding the product to cart.'});
    }
}
const getcartproducts=async (req,res)=>{
   

    try{
         const userId=req.user._id;
         const cartproducts=await user_collection.getcartproducts(userId);
    // const listofcartproducts=req.user.cart;//[{productId:...,quantity:...},{},...]
    // const db=getDb();

    // *** const cartproducts=[];
    // // for(const product of listofcartproducts){
    // //     const productdetails=await product_collection.fetchById(product.productId);
    // //     cartproducts.push({
    // //         product:productdetails,
    // //         quantity:product.quantity
    // //     }); 

    // // }*****
    // //***above cpde also correct use above or below code..in below code we are used new attribute */
    // const listofids=listofcartproducts.map(item=>item.productId);   
    // const cartproducts=await db.collection('products').find({ _id:{ $in: listofids }}).toArray();
    // //[{...},{...},...]inside each object we have _id,title,price,imageUrl,description,userId
    // //now we have to add quantity to each product object
    // const cartproductswithquantity=cartproducts.map(product=>{
    //     const quantityobj=listofcartproducts.find(item=>item.productId.toString()===product._id.toString());
    //     return {
    //         product:{...product},
    //         quantity:quantityobj.quantity
    //     };
    // });
    console.log('Fetched cart products:',cartproducts);//[{product:{...},quantity:...},{},...]
    res.status(200).json({data:cartproducts,message:'Cart products fetched successfully'});
    }
    catch(error){
        console.error('Error fetching cart products:',error);
        res.status(500).json({message:'An error occurred while fetching cart products.'});
    }
}
const removefromcart=async (req,res)=>{
    try{
        const productId=req.body.productId;
        const userId=req.user._id;
        console.log('Removing from cart - User ID:', userId, 'Product ID:', productId);
        const usercart=req.user.cart || [];
        const updatedcart=usercart.filter(item=>item.productId.toString()!==productId);
        const db=getDb();
        console.log('Updated cart after removal:', updatedcart);
        await db.collection('users').updateOne(
            {_id:userId},
            {$set:{cart:updatedcart}}
        );
        res.status(200).json({message:'Product removed from cart successfully'});
    }
    catch(error){
        console.error('Error removing product from cart:',error);
        res.status(500).json({message:'An error occurred while removing the product from cart.'});
    }
}
const createorder=async (req,res)=>{{
    try{
        const userId=req.user._id;
        const usercart=await user_collection.getcartproducts(userId);//[{product:{...},quantity:...},{},...]
        if(usercart.length===0){
            return res.status(400).json({message:'Cart is empty. Cannot create order.'});
        }
        let totalAmount=0;
        usercart.forEach(item=>{
            totalAmount+=item.product.price * item.quantity;
        });
        const db=getDb();
        const result=db.collection('orders').insertOne({
            userId:userId,
            items:usercart,//here each item contains product details and quantity..we are not storing the
            //  product ids bcz if we store the ids only then if product details changes in future it will
            //  affect the old orders
            totalAmount:totalAmount,
            createdAt:new Date()
        });
        //clear the cart after creating order
        await db.collection('users').updateOne(
            {_id:userId},
            {$set:{cart:[]}}
        );
        res.status(200).json({message:'Order created successfully'});
    }
    catch(error){
        console.error('Error creating order:',error);
        res.status(500).json({message:'An error occurred while creating the order.'});
    }
}}
const getorders=async (req,res)=>{{
    try{
        const userId=req.user._id;
        const db=getDb();
        const orders=await db.collection('orders').find({userId:userId}).toArray();
        console.log('Fetched orders for user:', userId, orders);
        res.status(200).json({data:orders,message:'Orders fetched successfully'});
    }
    catch(error){
        console.error('Error fetching orders:',error);
        res.status(500).json({message:'An error occurred while fetching orders.'});
    }
}}
module.exports={addtocart,getcartproducts,removefromcart,createorder,getorders};