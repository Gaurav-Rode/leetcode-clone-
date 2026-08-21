const express = require("express");
const { register,login,logout,getProfile,adminRegister,deleteprofile,problemSubmissionsByUser} = require("../controllers/userAuthen");
const userMiddleware = require("../middleware/usermiddleware");
const adminMiddleware = require("../middleware/adminmiddleware");
const authRouter= express.Router(); 

authRouter.post("/register",register);
authRouter.post("/login",login);
authRouter.post("/logout",userMiddleware,logout);
authRouter.get("/getProfile",getProfile);
authRouter.post("/admin/registration",adminMiddleware,adminRegister)
authRouter.post("/deleteprofile",userMiddleware,deleteprofile);
authRouter.post("/problem/:id",userMiddleware,problemSubmissionsByUser)
module.exports = authRouter; 

  