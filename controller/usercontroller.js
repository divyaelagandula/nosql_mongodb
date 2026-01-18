const user_collection=require('../models/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const signup=async (req,res)=>{
    try{
        console.log('Request Body:', req.body);
        const { name, email, password } = req.body;
        const userchecking=await user_collection.fetchByEmail(email);
        if(userchecking){
            return res.status(400).json({message:'Email already exists. Please use a different email.'});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=new user_collection(name,email,hashedPassword);
        const result=await user.createUser();
        console.log('User signed up successfully:',result);
        res.status(201).json({message:'User signed up successfully'});
    }
    catch(error){
        console.log(error);
    
        res.status(500).json({message:'An error occurred while signing up the user.'});
    }

}
function generateToken(user){
    const payload={
        userId:user._id,
        isAdmin:user.isAdmin
    };
    const token=jwt.sign(payload,'divyakavya');
    return token;
}
const login=async (req,res)=>{
    try{
        console.log('Request Body:', req.body);
        const { email, password } = req.body;
        const user=await user_collection.fetchByEmail(email);
        if(!user){
            return res.status(401).json({message:'Invalid email . Please try again.'});
        }
        const passwordMatch=await bcrypt.compare(password,user.password);

        if(!passwordMatch){

            return res.status(401).json({message:'Invalid  password. Please try again.'});
        }
        console.log('User logged in successfully:',user);
       
        res.status(200).json({message:'User logged in successfully',user:user,token:generateToken(user)});
    }
    catch(error){
        console.error('Error during login:',error);
        console.log(error);
        res.status(500).json({message:'An error occurred while logging in the user.'});
    }

}   
module.exports={signup,login};