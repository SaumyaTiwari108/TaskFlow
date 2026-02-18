import authRoutes from "./routes/auth.js";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import taskRoutes from "./routes/taskRoutes.js";

console.log("SERVER FILE LOADED");
dotenv.config();
console.log("Mongo URI:", process.env.MONGO_URI);
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req,res)=>{
  res.send("Backend is running");
});

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  app.listen(5000, ()=>console.log("Server running on 5000"));
})
.catch(err=>console.log(err));
