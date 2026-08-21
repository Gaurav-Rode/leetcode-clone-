require('dotenv').config();
const main =require("./config/database");
const express = require("express");
const app =express();
const authRouter =require("./routes/userAuth")
const redisClient = require("./config/redis");
const problem_router = require("./routes/problem_route");
const cookieParser = require('cookie-parser');
const submissionRouter = require('./routes/submit');

app.use(cookieParser());
app.use(express.json());

app.use("/user",authRouter);
app.use("/problem",problem_router);
app.use("/submission",submissionRouter);

const initilizeconnection = async ()=>{
    try{
        //connect both databases main and redis
        await Promise.all([main(),redisClient.connect()]);

        console.log("connected to databases");
        app.listen(process.env.PORT_NO,()=>{
            console.log("litening on port no 3000")
        })

    }
    catch(err){
        console.log("Error: "+err.message);
    }
}

initilizeconnection();

// main()
// .then(async()=>{
//     console.log("connected to database");
//     app.listen(process.env.PORT_NO,()=>{
//         console.log("litening on port no 3000")
//     })

// })
// .catch((err)=>{ 
//     console.log("Error Occured: ", err);
// })

 
