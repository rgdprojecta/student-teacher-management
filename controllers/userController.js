const mongoose = require("mongoose");
const PortalSession = require("../models/PortalSession");
const User = require("../models/User");
const { hashPassword } = require("../utils/password");

const validRoles = ["admin", "student", "teacher", "staff"];

exports.listUsers = async (req, res, next) => {
    try {
        const users = await User.find()
            .select("displayName email role createdAt")
            .sort({ role: 1, displayName: 1 });

        res.status(200).json({ data: users });
    } catch (error) {
        next(error);
    }
};

exports.createUser = async (req, res, next) => {
    const displayName = typeof req.body.displayName === "string" ? req.body.displayName.trim() : "";
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";
    const role = typeof req.body.role === "string" ? req.body.role : "";

    if (!displayName || !email || !password || !validRoles.includes(role)) {
        return res.status(400).json({ message: "Enter a name, email, password, and valid role." });
    }

    if (password.length < 8 || password.length > 128) {
        return res.status(400).json({ message: "Password must be between 8 and 128 characters long." });
    }

    try {
        const credentials = await hashPassword(password);
        const user = await User.create({ displayName, email, role, ...credentials });

        res.status(201).json({
            message: "Account created.",
            data: {
                _id: user._id,
                displayName: user.displayName,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "An account with this email already exists." });
        }
        next(error);
    }
};

exports.deleteUser = async (req, res, next) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid account ID." });
    }

    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "Account not found." });

        if (user._id.toString() === req.user.id) {
            return res.status(400).json({ message: "You cannot delete the account you are signed in with." });
        }

        if (user.role === "admin" && await User.countDocuments({ role: "admin" }) <= 1) {
            return res.status(400).json({ message: "The last admin account cannot be deleted." });
        }

        await Promise.all([
            User.deleteOne({ _id: user._id }),
            PortalSession.deleteMany({ userId: user._id })
        ]);

        res.status(200).json({ message: "Account deleted." });
    } catch (error) {
        next(error);
    }
};
