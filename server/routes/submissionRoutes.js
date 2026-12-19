const express = require("express");
const auth = require("../middleware/authMiddleware")
const router = express.Router();

const {createSubmission,getsubmisssionbyid,getDubmission} = require("../controllers/submissionController");

router.post("/create", auth, createSubmission)
router.get("/",auth,getDubmission)
router.get("/:id",auth,getsubmisssionbyid)

module.exports = router;