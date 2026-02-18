import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

// Register
router.post("/register", async (req,res)=>{
  console.log("BODY RECEIVED:", req.body);
  const {name,email,password} = req.body;
  const hashed = await bcrypt.hash(password,10);
  const user = await User.create({name,email,password:hashed});
  res.json(user);
});

// Login
router.post("/login", async (req,res)=>{
  const user = await User.findOne({email:req.body.email});
  if(!user) return res.status(404).json("User not found");

  const match = await bcrypt.compare(req.body.password, user.password);
  if(!match) return res.status(400).json("Wrong password");

  const token = jwt.sign({id:user._id}, process.env.JWT_SECRET);
  res.json({token});

});

router.get("/me", protect, async (req, res) => {
  res.json(req.user);
});

export default router;
