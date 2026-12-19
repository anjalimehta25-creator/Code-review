const SubmissionModel = require("../models/Submission")
const createSubmission =  async (req,res)=>{
    const{title,description,code,language } = req.body;
    try{
      const Newsubmission = await SubmissionModel.create({
            title:title,
            description:description,
            code:code,
            language:language,
            submittedBy: req.user.id

        })
        return res.status(201).json({message:"Submission created successfully",submission: Newsubmission})
    }catch(error){
return res.status(500).json({message:error.message})
    }
}


const getDubmission = async (req,res)=>{
    try{
const Getdata = await SubmissionModel.find()
return res.status(200).json({message:"Submissions fetched successfully",Getdata})
    }catch(error){
    return res.json({message:error.message})
    }
}

const getsubmisssionbyid = async(req,res) =>{
   try{
    const{id} = req.params
const GetSubmission = await SubmissionModel.findById(id)
if(GetSubmission == null){
    return res.status(404).json({message:"submission not found"})
}
return res.status(200).json({message:"submission found succesfully",GetSubmission})
   }catch(error){
return res.status(500).json({message:error.message})
   }
}


module.exports = {createSubmission,getsubmisssionbyid,getDubmission}