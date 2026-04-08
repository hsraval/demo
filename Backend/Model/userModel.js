const mongoose = require("mongoose");

const UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email must ne unqiue"],
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"password is required"],
        trim:true
    }
},{timestamps:true});

module.exports=mongoose.model("user",UserSchema);