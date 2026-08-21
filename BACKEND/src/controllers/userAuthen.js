const users = require("../models/user"); 
const submissions = require("../models/submission")
const validateData = require("../utilities/validator"); 
const bcrypt = require("bcrypt"); 
const jwt =require("jsonwebtoken"); 
const validator = require("validator"); 
const redisClient = require("../config/redis");
const { rollupVersion } = require("vite");

const register = async(req,res)=>{
    
    try{
        req.body.role = "User";
        const {firstname,email,role}=req.body;

        validateData(req.body);
        //we have validated data now check if it is already present or not
        
        const ispresent = await users.exists({email});
        if(ispresent){
            throw new Error("User with same email already exists.");
        };

        //password encryption before it store to database
        req.body.password = await bcrypt.hash(req.body.password,10);
        
        
        //user creation
        const user = await users.create(req.body);
       
        //sending user a jwt token
        const token = jwt.sign({id:user._id,firstname,role,email},process.env.JWT_KEY,{expiresIn:60*60});
        res.cookie('token',token,{maxAge:60*60*1000});
        res.send("User registered successfully.")

    }
    catch(err){
        res.status(400).send("Error: "+err.message);
    }
}

const login = async(req,res)=>{
    try{
        
        //get data form user and validate it
        const{email,password,firstname}=req.body;
        if(!email || !password){
            throw new Error("Provide proper data for login.");
        }
        if(!validator.isEmail(email)){
            throw new Error("email is not in proper format.");
        }
    
        
        //find user if present with same email and checck password if is correct or not
        const user = await users.findOne({email});
        //checck if user present or not
        if(!user){
            throw new Error("User Not Present");
        }

        const same_pass = await bcrypt.compare(password,user.password);
        if(!same_pass){
            throw new Error("Invalid Credentials.");
        }

        //send token to user and response as they have loged in succeessfully;

        const token = jwt.sign({id:user._id,role:user.role,firstname,email},process.env.JWT_KEY,{expiresIn:60*60});
        res.cookie('token',token,{maxAge:60*60*1000});
        res.status(200).send(`${user.role} loged in successfully.`)

    }
    catch(err){
        res.status(401).send("Error: "+err.message);
    }
}

const getProfile = async(req,res)=>{
    try{
        
    }
    catch(err){
        res.send("Error:"+err.message);
    }
}

const logout = async(req,res)=>{
    try{ 
        
        const {token} = req.cookies;
        const payload = jwt.decode(token);

        await redisClient.set(`token:${token}`,"Blocked");
        await redisClient.expireAt(`token:${token}`,payload.exp);

        res.cookie("token",null,{expires:new Date(Date.now())});
        res.status(200).send("Loged out successfully.")
        

    }
    catch(err){
        res.status(503).send("Error: "+err.message);
    }
}

const adminRegister = async (req,res)=>{
     
    try{
        
        if(!req.body){
            throw new Error("data is not present.");
        }

        const {firstname,email,role}=req.body;
        
        validateData(req.body);

        req.body.role = role;

        validateData(req.body);
        //we have validated data now check if it is already present or not
        
        const ispresent = await users.exists({email});
        if(ispresent){
            throw new Error("User with same email already exists.");
        };

        //password encryption before it store to database
        req.body.password = await bcrypt.hash(req.body.password,10);

        //user creation
        const user = await users.create(req.body);

        //sending user a jwt token
        const token = jwt.sign({id:user._id,firstname,role,email},process.env.JWT_KEY,{expiresIn:60*60});
        res.cookie('token',token,{maxAge:60*60*1000});
        res.send("User registered successfully.")

    }
    catch(err){
        res.status(400).send("Error: "+err.message);
    }
}

const deleteprofile = async (req,res)=>{
    const userId = req.result;
    try{
        //find user from users and delete it 
        const user = await users.findOneAndDelete(userId);
        //find all submissions done by the user and delete them
        
        //we can do this using following and also with post hook function in schema;
        await submissions.deleteMany({userId:userId});
        res.status(200).send("User profile deleted succesfully.")

    }
    catch(err){
        res.status(400).send("Error Occured:"+err);
    }
}

const problemSubmissionsByUser = async (req,res)=>{
   
    try{
        const userId = req.result;
        const problemId = req.params.id;
        // It would be difficult if we dont make indexing and just found in whole database system
        //lets make compound indexing with userId and problemId and then would be little bit easy to find data
        const data = await submissions.find({
            userId,problemId
        });
        if(data.length==0){
            return res.status(200).send("no Submissions found.");
        }
        
        return res.status(200).send(data);


    }
    catch(err){
        res.status(500).send("Error Occured:"+err)
    }

}

module.exports={register,login,logout,getProfile,adminRegister,deleteprofile,problemSubmissionsByUser};