const mongoose = require("mongoose");

const TaskSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true,"Title is required"],
        unique:[true,"Title must ne unqiue"],
        trim:true
    },
    description:{
        type:String,
        trim:true,
        default:""
    },
    status:{
        type:String,
        enum:["pending","completed"],
        default:"pending"
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    isDeleted:{
        type:Boolean,
        default:false
    }
},{timestamps:true});


module.exports=mongoose.model("task",TaskSchema);
