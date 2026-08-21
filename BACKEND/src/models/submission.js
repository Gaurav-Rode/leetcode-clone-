const mongoose = require("mongoose");
const {Schema} = require("mongoose");

const submissionSchema = new Schema({
    userId:{
        type: Schema.Types.ObjectId,
        ref: "user",
        required:true
    },
    problemId:{
        type: Schema.Types.ObjectId,
        ref: "problem",
        required:true
    },
    code:{
        type:String,
        required:true
    },
    language:{
        type:String,
        enum:["c++","java","python","js"],
        required:true
    },
    status:{
        type: String,
        enum:["pending","accepted","wrong_answer","error"],
        default:"pending"
    },
    runtime:{
        type:Number,
        default:0
    },
    memory:{
        type: Number,
        default:0   
    },
    errorMessage:{
        type:String,
        default:""
    },
    testCasesPassed:{
        type:String,
        default:""
    },
    totalTestCases:{
        type:String,
        default:""
    }
},{timestamps:true})

submissionSchema.index({userId:1,problemId:1});

const submissions = mongoose.model("submission",submissionSchema);
module.exports = submissions;