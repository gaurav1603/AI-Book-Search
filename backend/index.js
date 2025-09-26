const express=require("express")
const app=express()
const dotenv=require("dotenv")
const cors=require("cors")
const PORT=process.env.PORT||4000
const database=require("./config/database")
const userRoutes=require("./routes/userRoutes")
dotenv.config()
database.connect()
app.use(express.json())
app.use(
    cors({
        origin:"*",
        credentials:true
    })
)
app.use("/api/v1/auth",userRoutes)
// app.use("/api/v1/profile",profileRoutes);
app.get("/",(req,res)=>{
    return res.json({
        success:true,
        message:"Your Server is up and running"
    })
})
app.listen(PORT,()=>{
    console.log(`APP IS LISTENING AT http://localhost:${PORT}`)
})