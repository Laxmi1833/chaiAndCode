import dotenv from "dotenv";
import mongoose from "mongoose";
import { DB_NAME } from "../contants.js";
dotenv.config({path:"../.env"});


const connectDB= async ()=>{
    try{
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
        console.log("mongodb connected");
    }catch(error){
        console.error("error in connection from mongo db ! = ",error);
    }
}
export default connectDB;