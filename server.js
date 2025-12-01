const express=require("express");

const app=express();
require("dotenv").config();
const cors=require("cors");
const cookieparser=require("cookie-parser");
const connectDB=require("./src/config/db");
connectDB();
const authrouter=require("./src/routes/authRoutes");
const port=process.env.PORT||5000;
app.use(cors({credentials:true,origin:"http://localhost:3000"}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieparser());
app.use("/api/auth",authrouter);


app.listen(port,()=>console.log(`Server started on PORT:${port}`));
