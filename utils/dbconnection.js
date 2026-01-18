const mongodb=require('mongodb');
const MongoClient=mongodb.MongoClient;//it is the class which helps to connect to mongo server

let db;

const mongoConnect=async (callback)=>{
    const client=await MongoClient.connect('mongodb+srv://divyaelagandula9014user:8ROpTsMC4OFsQ8mJ@cluster0.inkknha.mongodb.net/flipkart');
    console.log(client);
    db=client.db("onlinestore");//it creates a new database if it does not exist
    callback();
};
const getDb=()=>{
    if(db){
        return db;
    }
    throw 'No database found!';
};

module.exports={mongoConnect,getDb};