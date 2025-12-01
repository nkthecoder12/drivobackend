const usermodel=require("../models/User");
const transporter=require("../config/nodemailer");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");

const signup=async(req,res)=>{
    const{name,email,password}=req.body;
    if(!name||!email||!password){
        return res.json({
            success:false,
            message:"All fields are required"
        })
    }
    try{
        const hashedpassword=await bcrypt.hash(password,10);

            const existinguser=await usermodel.findOne({email});
            if(existinguser){
                return res.json({
                    success:false,
                    message:"User already exists"
                })
            }
            const newuser=await usermodel.create({name,email,password:hashedpassword});
           
            const token=jwt.sign({
                id:newuser._id},process.env.JWT_SECRET,{expiresIn:"5d"});

            res.cookie("token",token,{
                httpOnly:true,
                secure:false,
                sameSite:"strict",
                maxAge:5*24*60*60*1000

            })

            res.status(201).json({
                success:true,
                message:"User created successfully",
                user:newuser

            })
    }catch(error){
        return res.json({
            success:false,
            message:"Error creating user",
            error:error.message
        })
    }
}


const login=async(req,res)=>{
    const{email,password}=req.body;
    if(!email||!password){
        return res.json({
            success:false,
            message:"All fields are required"
        })
    }
    try{
        const user=await usermodel.findOne({email});    
        if(!user){
            return res.json({
                success:false,
                message:"User not found"
            })
        }
        const isvalidpassword=await bcrypt.compare(password,user.password);
        if(!isvalidpassword){
            return res.json({
                success:false,
                message:"Invalid password"
            })
        }
        const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"5d"});
        res.cookie("token",token,{httpOnly:true,secure:false,sameSite:"strict",maxAge:5*24*60*60*1000});
        res.status(200).json({success:true,message:"Login successful",user});
    
    }catch(error){
        return res.json({
            success:false,
            message:"Error logging in",
            error:error.message
        })
    }
}

const logout=async (req,res)=>{
    try{
        res.clearCookie("token",{httpOnly:true,secure:false,sameSite:"strict",maxAge:0});
        res.status(200).json({success:true,message:"Logged out successfully"});
    }catch(error){
        return res.json({
            success:false,
            message:"Error logging out",
            error:error.message
        })
    }

}
module.exports={signup,login,logout,sendotp};