const bcrypt = require("bcrypt");

const { User } = require("../models");
const { generateToken } = require("../utils/jwt");
const ApiResponse = require("../utils/ApiResponse");

exports.register = async (req, res) => {
    try {
        const {
            name,
            email,
            password
        } = req.body;
        const exists = await User.findOne({
            where: {
                email
            }
        });
        if (exists) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }
        const hash = await bcrypt.hash(
            password,
            10
        );
        const user = await User.create({
            roleId: 1,
            name,
            email,
            password: hash,
        });
        return res.status(201).json(
            new ApiResponse(201,"User Registered",user)
        );
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }

};

exports.login = async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        const user = await User.findOne({
            where: {
                email
            }
        });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {
            return res.status(400).json({
                message: "Invalid Credentials"
            });
        }
        const token = generateToken({
            id: user.id,
            roleId: user.roleId
        });
        return res.json(
            new ApiResponse(200, "Login Successful", { token })
        );
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};