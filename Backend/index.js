const express=require("express");
require("dotenv").config();
const app=express();
const connection=require("./Config/config");
const cors=require("cors");
const authRoutes=require("./Routes/authRoutes");
const taskRoutes=require("./Routes/taskRoutes");

connection();

// middleware
app.use(express.json());
app.use(cors({
    origin:process.env.CLIENT_URL,
    credentials:true
}));

// Routes
app.use("/api/auth",authRoutes);
app.use("/api/tasks",taskRoutes);
app.use((req,res,next)=>{
    res.status(404).json({success:false,msg:"Route not found"});
})

const port = process.env.PORT || 8000;

app.listen(port,()=>{
    console.log("Server started on PORT ",{port})
});

app.use((err,req,res,next)=>{
    const statuscode=err.statuscode||500;
    res.status(statuscode).json({success:false,msg:err.message || "Internal Server error"});
})