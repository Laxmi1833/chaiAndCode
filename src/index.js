
//import dotenv from "dotenv";
import app from './app.js';
import connectDB from "./db/index.js";

//dotenv.config({path:'../.env'});
console.log("hello")

connectDB()
.then(()=>{
    app.listen(process.env.PORT,()=>{
       console.log(`server is running on ${process.env.PORT}`);
    })
})
.catch((err)=>{
     console.log ("mongodb connection error !! ", err);
})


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