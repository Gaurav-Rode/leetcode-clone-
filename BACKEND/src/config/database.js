require('dotenv').config();
const mongoose = require("mongoose");

const main = async function(){
    await mongoose.connect(process.env.ConnectString);
}

module.exports=main; 
