const user_collection=require('./models/user');
const {mongoConnect}=require('./utils/dbconnection');
const bcrypt=require('bcrypt');


const createAdminUser=async ()=>{
    try{
        const name='admin';
        const email='admin@example.com';
        const password='admin';

        const userchecking=await user_collection.fetchByEmail(email);
        if(userchecking){
            console.log('Admin user already exists.');
            return;
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const adminUser=new user_collection(name,email,hashedPassword,'true');
        const result=await adminUser.createUser();
        console.log('Admin user created successfully:',result);
    }
    catch(error){
        console.log('Error creating admin user:',error);
    }

}
mongoConnect(()=>{
    createAdminUser();
});