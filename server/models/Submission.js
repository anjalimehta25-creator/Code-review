const mongoose = require("mongoose")
const SubmissionSchema = mongoose.Schema({
    title:{
      type:String,
      required:true
    },
    description:{
        type:String,
        required:true
    },
    code:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    submittedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref: "UserModel",
        required:true
    }

}
)
const SubmissionModel = mongoose.model("SubmissionModel",SubmissionSchema)

module.exports = SubmissionModel