const mongoose = require("mongoose");
const taskModel = require("../Model/taskModel");

exports.getAllTask = async(req,res,next) =>{
    try{
        if(!req.user || !req.user._id){
            return res.status(401).json({success:false,msg:"Unauthorized: User not found"});
        }

        if(!mongoose.Types.ObjectId.isValid(req.user._id)){
            return res.status(401).json({success:false,msg:"Invalid user id"});
        }

        const query={
            isDeleted:false,
            userId:req.user._id
        }

        const page=Number(req.query.page) || 1;
        const limit=Number(req.query.limit) || 5;
        const skip=(page-1)*limit;
        
        const totalTasks=await taskModel.countDocuments(query);

        const data=await taskModel.find(query)
        .populate("userId","name")
        .skip(skip)
        .limit(limit)
        .sort({createdAt:-1});

        res.status(200).json({
            success:true,
            page,
            limit,
            totalPage:Math.ceil(totalTasks/limit),
            data:data
        });
    }
    catch(error){
        next(error);
    }
}

exports.getById= async(req,res,next) =>{
    try{
        const id=req.params.id;

        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(401).json({success:false,msg:"Invalid task ID"});
        }

        if(!req.user || !req.user._id){
            return res.status(401).json({success:false,msg:"Unauthorized:user not found"});
        }

        const data=await taskModel.findOne({_id:id,userId:req.user._id,isDeleted:false});
        
        if(!data){
            return res.status(404).json({success:false,msg:"task not found"});
        }

        return res.status(200).json({
            success:true,
            data
        })
    }catch(error){
        next(error);
    }
}

exports.addTask = async(req,res,next) =>{
    try{
        const {title,description} =req.body;

        if(!req.user || !req.user._id){
            return res.status(401).json({success:true,msg:"Unauthorised:user not found"});
        }

        if(!mongoose.Types.ObjectId.isValid(req.user._id)){
            return res.status(400).json({success:false,msg:"Invalid user ID"});
        }

        if(title?.trim() === ""){
            return res.status(400).json({success:false,msg:"Title cannot be empty"});
        }

        const task=await taskModel.create({
            title,
            description,
            userId:req.user._id
        });

        res.status(200).json({success:true,msg:"Task added successfully"});
    }
    catch(error){
        next(error);
    }
}


exports.editTask = async(req,res,next) =>{
    try{
        const id=req.params.id;
        
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(200).json({success:false,msg:"Invalid Task ID"});
        }
        
        const {title,description,status}=req.body;

        if(!req.user || !req.user._id){
            return res.status(401).json({success:false,msg:"Unauthorized:user not found"});
        }

        const task=await taskModel.findOne({_id:id,isDeleted:false,userId:req.user._id});
        
        if(!task){
            return res.status(404).json({success:false,msg:"Task not found or already deleted"});
        }

        if(title?.trim() === ""){
            return res.status(400).json({success:false,msg:"Title cannot be empty"});
        }

        if(status && !['pending','completed'].includes(status)){
            return res.status(400).json({success:false,msg:"Invalid status value"});
        }

        if(title !== undefined){
            task.title=title.trim();
        }
        if(description !== undefined){
            task.description=description.trim();
        }
        if(status !== undefined){
            task.status=status;
        }

        const updatedTask=await task.save();

        res.status(200).json({
            success:true,
            msg:"Task updated successfully",
            data:updatedTask
        });
    }
    catch(error){
        next(error);
    }
}



exports.deleteTask = async(req,res,next) =>{
    try{
        const id=req.params.id;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(401).json({success:false,msg:"Invalid Task ID"});
        }

        if(!req.user || !req.user._id){
            return res.status(401).json({success:false,msg:"Unauthorized:User not found"});
        }

        const task=await taskModel.findOne({_id:id,userId:req.user._id,isDeleted:false});

        if(!task){
            return res.status(404).json({success:false,msg:"Task not found or already deleted"});  
        }

        task.isDeleted=true;
        await task.save();

        res.status(200).json({
            success:true,
            msg:"Task deleted successfully"
        })
    }
    catch(error){
        next(error);
    }
}