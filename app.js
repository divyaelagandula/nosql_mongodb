const express=require('express');
const { mongoConnect }=require('./utils/dbconnection');
const productRoutes=require('./routes/productRoutes');   
//const productRoutes =require('./routes/productRoutes');
const path=require('path');
const app=express();
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','signup.html'));
});
app.get('/login',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','login.html'));
});
app.get('/signup',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','signup.html'));
});
app.use('/user',require('./routes/userRoutes')); 
app.get('/shop',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','shop.html'));
});
app.get('/navbar',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','navbar.html'));
});
app.get('/add-product',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','addproduct.html'));

});
app.get('/admin-products',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','adminproducts.html'));    
});
app.use('/cart',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','cart.html'));    
});
app.get('/orders',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','orders.html'));    
});
app.get('/productdetails',(req,res)=>{
    res.sendFile(path.join(__dirname,'views','productdetails.html'));
}); 
app.use('/api/product',productRoutes);
app.use('/api/cart',require('./routes/cartRoutes'));
//app.use('/products',productRoutes);
// app.get('/add-product',(req,res)=>{
//     res.sendFile(path.join(__dirname,'views','addproduct.html'));
// });
mongoConnect(()=>{
    app.listen(3000,()=>{
        console.log('server is running on port 3000');
    });
});
