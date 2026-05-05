const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Create
router.post("/", async (req, res)=>{
  try{
    const user = await User.create(req.body);
    res.json(user);
  }catch(err){
    res.json(err);
  }
});

// Read All
router.get("/",async(req, res)=>{
  try{
    const users = await User.find();
    res.json(users);
  }catch(err){
    res.json(err);
  }
});

// Update
router.put("/:id", async (req, res)=>{
  try{
    const updated = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new:true}
    );
    res.json(updated);
  }catch(err){
    res.json(err);
  }
});

// Delete
router.delete("/:id", async (req, res)=>{
  try{
    await User.findByIdAndDelete(req.params.id);
    res.json({message:"Deleted"});
  }catch(err){
    res.json(err);
  }
});

module.exports = router;