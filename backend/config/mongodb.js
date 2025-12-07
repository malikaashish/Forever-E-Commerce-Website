import mongoose from "mongoose";

const connectDB= async()=>{
    mongoose.connection.on('connected',()=>{
        console.log("DB Connected");  
    })
    await mongoose.connect(`${process.env.MONGODB_URI}/Projects_ecomm`)
}

export default connectDB;