const ReviewModel = require("../models/Review");
const SubmissionModel = require("../models/Submission");

const createReview = async (req, res) => {
    try {
        const { submission, feedback, rating } = req.body;
        const reviewedBy = req.user.id;
        const existSubmission = await SubmissionModel.findById(submission);
        if (!existSubmission) {
            return res.status(404).json({
                message: "Submission not found"
            });
        }
        const NewReview = await ReviewModel.create({
            submission,
            reviewedBy,
            feedback,
            rating
        });

        return res.status(201).json({
            message: "Review created successfully",
            review: NewReview
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};


const getReviews = async (req, res) => {
    try {
        const { submissionId } = req.params;

        const reviews = await ReviewModel.find({
            submission: submissionId
        });

        return res.status(200).json({
            message: "Reviews fetched successfully",
            reviews
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { createReview, getReviews };