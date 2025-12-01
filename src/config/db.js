const mongoose=require("mongoose");

const connectDB=async()=>{
    mongoose.connect.on('connected',()=>{
        console.log("MongoDB connected");
    })
    mongoose.connect.on('error',(err)=>{
        console.log("MongoDB connection error",err);
    })
    await mongoose.connect(`${process.env.MONGO_URI}`);
    console.log("MongoDB connected");
}

module.exports=connectDB;