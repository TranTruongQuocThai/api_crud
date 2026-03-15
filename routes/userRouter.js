const express = require("express");
const router = express.Router();
const User = require("../models/User");


// CREATE USER
router.post("/",async(req,res)=>{

    const user = new User(req.body);

    await user.save();

    res.json(user);

});


// GET ALL USER
router.get("/",async(req,res)=>{

    const users = await User.find({
        deleted:false
    }).populate("role");

    res.json(users);

});


// GET USER BY ID
router.get("/:id",async(req,res)=>{

    const user = await User.findById(req.params.id)
    .populate("role");

    res.json(user);

});


// UPDATE USER
router.put("/:id",async(req,res)=>{

    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(user);

});


// SOFT DELETE USER
router.delete("/:id",async(req,res)=>{

    await User.findByIdAndUpdate(
        req.params.id,
        {deleted:true}
    );

    res.json({message:"User deleted (soft)"});

});

module.exports = router;