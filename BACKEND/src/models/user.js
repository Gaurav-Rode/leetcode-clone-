const mongoose = require("mongoose")
const {Schema} = require("mongoose");
const problem = require("./problem");

const userSchema = new Schema ({
    firstname:{
        type:String,
        required:true,
        minlength:3, 
        maxlength:20
    },
    lastname:{
        type:String,
        required:true,
        minlength:3,
        maxlength:20
    },
    age:{
        type:Number, 
        min:6,
        max:80
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        immutable:true,
        trim:true
    },
    role:{
        type:String,
        enum:["User","Admin"],
        default:"User", 
    },
    problem_solved:{
        type:[{
            type:Schema.Types.ObjectId,
            ref:"problem"
        }]
    },
    password:{
        type: String,
        required:true
    }
})

//this is post hook function to perform after the event "findOneAndDelete"
userSchema.post("findOneAndDelete",async function (doc){
    await mongoose.model("submissions").deleteMany({
        userId:doc._id
    })
})
 
const users = mongoose.model("user",userSchema);
module.exports = users; 