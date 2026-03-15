
const express = require("express");
const router = express.Router();
const Role = require("../Models/Role");


// CREATE ROLE
router.post("/",async(req,res)=>{

    const role = new Role(req.body);

    await role.save();

    res.json(role);

});


// GET ALL ROLE
router.get("/",async(req,res)=>{

    const roles = await Role.find();

    res.json(roles);

});


// GET ROLE BY ID
router.get("/:id",async(req,res)=>{

    const role = await Role.findById(req.params.id);

    res.json(role);

});


// UPDATE ROLE
router.put("/:id",async(req,res)=>{

    const role = await Role.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    );

    res.json(role);

});


// DELETE ROLE
router.delete("/:id",async(req,res)=>{

    await Role.findByIdAndDelete(req.params.id);

    res.json({message:"Role deleted"});

});

module.exports = router;