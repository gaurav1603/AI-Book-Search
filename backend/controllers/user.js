const User=require("../models/user")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
exports.signup=async(req,res)=>{
    try {
        const {
            firstname,
            lastname,
            email,
            password,
            confirmPassword,
        }=req.body
        if(!firstname || !lastname || !email || !password || !confirmPassword){
            return res.status(403).send({
                success:false,
                message:"All fields are required"
            })
        }
        if(password!==confirmPassword){
            return res.status(400).json({
                success:false,
                message:"Password and confirm password do not match"
            })
        }
        const existingUser=await User.findOne({email})
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:"User already exists. Please Sign in"
            })
        }
        const hashedPassword=await bcrypt.hash(password,10)
        const user=await User.create({
            firstname,
            lastname,
            email,
            password:hashedPassword,
            image:""
        })
        return res.status(200).json({
            success:true,
            data:user,
            message:"User Created Successfully"
        })
    } catch (error) {
        console.log("Error during creating user")
        return res.status(500).json({
            success:false,
            message:"User cannot be signup, please try again"
        })
    }
}
exports.login=async(req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(403).send({
                success:false,
                message:"all fields are required for login"
            })
        }
        const user=await User.findOne({email})
        if(!user){
            return res.status(401).json({
                success:false,
                message:"User is not registered with us Please signup"
            })
        }
        if(await bcrypt.compare(password,user.password)){
            const token=jwt.sign({
                email:user.email,id:user._id
            },
            process.env.JWT_SECRET,
            {expiresIn:"24h"}
            )
            user.token=token
            user.password=undefined
            const options={
                expiresIn:new Date(Date.now()+3*24*60*60*1000),
                httpOnly:true
            }
            res.cookie("token",token,options).status(200).json({
                success:true,
                message:"User Login success",
                token,
                data:user
            })
        }
        else{
            return res.status(401).json({
                success:false,
                message:"Password is incorrect"
            })
        }
    } catch (error) {
        console.log("Error while login")
        return res.status(500).json({
            success:false,
            message:"User canno be login, please try again"
        })
    }
}
exports.forgetpassword=async(req,res)=>{
    try {
        const {email,newpassword}=req.body
        if(!email || !newpassword){
            return res.status(400).json({
                success:false,
                message:"Email and newpassword is required for forget password"
            })
        }
        const user=await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success:false,
                message:"Email is not registered with us, please signup"
            })
        }
        const hashedpassword=await bcrypt.hash(newpassword,10)
        const updateuserDetails=await User.findByIdAndUpdate(
            req.id,
            {password:hashedpassword},
            {new:true}
        )
        return res.status(200).json({
            success:true,
            user:updateuserDetails,
            message:"Password is Change"
        })
    } catch (error) {
        console.log("Error occurred while updating password:", error)
        return res.status(500).json({
            success:false,
            message:"Error occurred while updating password",
            error:error.message
        })
    }
}