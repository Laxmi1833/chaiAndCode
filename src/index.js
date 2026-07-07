

import express from "express";
import connectDB from "./db/index.js";
const app=express();

console.log("hello");

connectDB();


// import mongoose from "mongoose";
// import { DB_NAME } from "./contants.js";

// (async() =>{
//     try{
//      await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//      app.on("error",(error) =>{
//         console.log("error: ",error);
//      })

//      app.listen(process.env.PORT,()=>{
//         console.log("app is listening")
//      }) 
//     }catch(error){
//         console.error("error :",error);
//         throw error;
//     }
// })()