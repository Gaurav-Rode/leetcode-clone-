const jwt =require("jsonwebtoken");
const users =require("../models/user");
const redisClient= require("../config/redis");

const adminMiddleware = async (req,res,next)=>{

        try{

        const { token } = req.cookies;

        if(!token){
            throw new Error("Token not present.");
        
        }
        const payload = jwt.verify(token,process.env.JWT_KEY);

        if(!payload){
            throw new Error("Invalid Token.");
        }
        
        if(payload.role!='Admin'){
            throw new Error("Admin not detected.")
        }
        
        const {id} = payload;
        if(!id){
            throw new Error("No user id present.");
        } 

        const user= await users.findById(id);

        if(!user){
            throw new Error("No user found. ")
        }

        //check if token is present in redis if so throw an error;

        const ispresent = await redisClient.exists(`token:${token}`);

        if(ispresent){
            throw new Error("Invalid Token.");
        }

        //look what exactly above line does
        req.result = user; 
        next();
    }
    catch(err){
        res.send("Error:"+err);
    }
}

module.exports =adminMiddleware;