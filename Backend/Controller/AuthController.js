const userModel=require("../Model/userModel");
const JWT=require("jsonwebtoken");
const bcrypt=require("bcryptjs");

exports.registerUser=async(req,res,next)=>{
    try{
        const name=req.body.name?.trim();
        const email=req.body.email?.trim();
        const password=req.body.password?.trim();

        if(!name || !email || !password){
            return res.status(400).json({success:false,msg:"All fields are required"});
        }

        const data=await userModel.findOne({email});

        if(data){
            return res.status(400).json({success:false,msg:"user already exists"});
        }

        const salt=await bcrypt.genSalt(10);
        const passwordhash=await bcrypt.hash(password,salt);

        await userModel.create({
            name,
            email,
            password:passwordhash
        });

        return res.status(200).json({success:true,msg:"User Registered Successfully"});
    }
    catch(error){
        next(error);
    }
}

exports.LoginUser=async(req,res,next)=>{
    try{
        const email=req.body.email?.trim();
        const password=req.body.password?.trim();

        if(!email || !password){
            return res.status(401).json({success:false,msg:"All fields are required"});
        }

        const user=await userModel.findOne({email});

        if(!user){
            return res.status(401).json({success:false,msg:"Invalid email or password"});
        }
        
        const ismatch=await bcrypt.compare(password,user.password);
        
        if(!ismatch){
            return res.status(401).json({success:false,msg:"Invalid email or password"});
        }

        const token=JWT.sign(
            {_id:user._id,email:user.email},
            process.env.SECRET_KEY,
            {expiresIn:"1h"}
        );

        res.status(200).json({success:true,token,msg:"User Logged-in Successfully"});
    }
    catch(error){
        next(error);
    }
}