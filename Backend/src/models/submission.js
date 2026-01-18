const mongoose = require('mongoose')
const {Schema} = mongoose;

const submissionSchema = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    problemID:{
        type:Schema.Types.ObjectId,
        ref:'problem',
        required:true
    },
    code:{
        type:String,
        required:true,
    },
    language:{
        type:String,
        required:true,
        enum:['javascript','cpp','java']
    },
    status:{
        type:String,
        enum:["pending","In Queue", 
        "Processing", 
        "Accepted", // id: 3
        "Wrong Answer", // id: 4
        "Time Limit Exceeded", // id: 5
        "Compilation Error", // id: 6
        "Runtime Error (SIGSEGV)", // id: 7
        "Runtime Error (SIGXFSZ)", // id: 8
        "Runtime Error (SIGFPE)", // id: 9
        "Runtime Error (SIGABRT)", // id: 10
        "Runtime Error (NZEC)", // id: 11
        "Runtime Error (Other)", // id: 12
        "Internal Error", // id: 13
        "Exec Format Error"],
        default:'pending'
    },
    runtime:{
        type:Number,
        default:0
    },
    errorMessage:{
        type:String,
        default:'',
        maxlength: 10000
    },
    testCasesPassed:{
        type:Number,
        default:0
    },
    totalTestCases:{
        type:Number,
        default:0
    },
},{
    timestamps:true
});

submissionSchema.index({userId:1,problemID:1})

const Submission = mongoose.model('submission',submissionSchema);

module.exports = Submission;