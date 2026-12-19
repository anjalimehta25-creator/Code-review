const UserModel = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existuser = await UserModel.findOne({ email });

        if (existuser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const NewUser = await UserModel.create({
            name,
            email,
            password: hashedPassword,
            role: "student"
        });

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: NewUser._id,
                name: NewUser.name,
                email: NewUser.email,
                role: NewUser.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const Exist_user = await UserModel.findOne({ email });
        if (!Exist_user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const match_pass = await bcrypt.compare(
            password,
            Exist_user.password
        );

        if (!match_pass) {
            return res.status(401).json({
                message: "Password is wrong. Please enter correct password"
            });
        }

        const token = jwt.sign(
            {
                id: Exist_user._id,
                role: Exist_user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "25d"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: Exist_user._id,
                name: Exist_user.name,
                email: Exist_user.email,
                role: Exist_user.role
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const logout = async (req, res) => {
    try {
        return res.status(200).json({
            message: "Logout successfully"
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    register,
    login,
    logout
};
