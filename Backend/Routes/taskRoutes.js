const express=require("express");
const router=express.Router();
const protect=require("../Middleware/authMiddleware");
const {getAllTask,getById,addTask,editTask,deleteTask}=require("../Controller/TaskController");

router.get("/",protect,getAllTask);
router.get("/:id",protect,getById);
router.post("/",protect,addTask);
router.patch("/:id",protect,editTask);
router.delete("/:id",protect,deleteTask);

module.exports=router;