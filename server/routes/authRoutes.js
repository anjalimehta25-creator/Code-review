const express = require("express")
const router = express.Router()

const{login,register,logout} = require("../controllers/authController")
const auth = require("../middleware/authMiddleware");

router.post("/register",register)
router.post("/login",login)
router.post("/logout", auth, logout);

module.exports= router