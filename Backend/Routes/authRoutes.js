const express=require("express");
const router=express.Router();
const {registerUser,LoginUser}=require("../Controller/AuthController");

router.post("/register",registerUser);
router.post("/login",LoginUser);

module.exports=router;