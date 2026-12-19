const mongoose = require("mongoose")
const ReviewSchema = mongoose.Schema({
    submission:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"SubmissionModel",
      required:true
    },
    reviewedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"UserModel",
        required:true
    },
    feedback:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        required:true,
        min:1,
        max:5
    },

}
)
const ReviewModel = mongoose.model("ReviewModel", ReviewSchema)

module.exports = ReviewModel