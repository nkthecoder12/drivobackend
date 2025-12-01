const mongoose=require("mongoose");


const UserSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true},
    password:{type:String,required:true},
    verifyotp:{type:String,default:" "},
    isVerified:{type:Boolean,default:false},
    otpexpiresat:{type:Number,default:0},
    resetotp:{type:String,default:" "},
    resetotpexpiresat:{type:Number,default:0}
})

const usermodel=mongoose.model("Userdrivo",UserSchema);
module.exports=usermodel;