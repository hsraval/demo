const mongoose=require("mongoose");

const connection = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connection successfull");
    }catch(err){
        console.log("Connection Failed");
        process.exit(1);
    }
}

module.exports=connection;