const express=require("express")
const router=express.Router()
const {
    signup,
    login,
    forgetpassword
}=require("../controllers/user")
router.post("/signup",signup)
router.post("/login",login)
router.post("/forget-password",forgetpassword)
module.exports=router