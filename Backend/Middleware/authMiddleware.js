const jwt=require("jsonwebtoken");
const User=require("../Model/userModel");

// const protect = async(req,res,next) =>{
//     try{
//         let token;
//         if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
//             token=req.headers.authorization.split(" ")[1];

//             if(!token){
//                 return res.status(401).json({success:false,msg:"Token is missing"});
//             }

//             const decode=JWT.verify(token,process.env.SECRET_KEY);

//             const user=await userModel.findById(decode._id).select("-password");

//             if(!user){
//                 return res.status(401).json({success:false,msg:"User not found"});
//             }

//             req.user=user;
//             next();
//         }else{
//             return res.status(401).json({success:false,msg:"Unauthorized or missing token"});
//         }
//     }catch(error){
//         next(error);
//     }
// }

// module.exports=protect;

const protect = async (req, res, next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];

            const decoded = jwt.verify(token, process.env.SECRET_KEY);

            req.user = await User.findById(decoded._id).select("-password");

            next();
        } else {
            return res.status(401).json({ msg: "No token" });
        }
    } catch (error) {
        return res.status(401).json({ msg: "Token failed" });
    }
};

module.exports=protect