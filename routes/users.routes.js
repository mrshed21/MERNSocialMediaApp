import express from "express";
import UserModel from "../models/User.model.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
const router = express.Router();

router.post("/register",async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);
        const user = new UserModel({ name, email, password: hashedPassword });
        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET,{ expiresIn: "1h" });
        res.status(201).json({ message: "User registered successfully" ,id: user._id, name: user.name, email: user.email, token});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post("/login",async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await bcryptjs.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET,{ expiresIn: "1h" });
        res.status(200).json({ message: "User logged in successfully" ,id: user._id, name: user.name, email: user.email, token});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/:id",async (req, res) => {
    try {
        const user = await UserModel.findById(req.params.id).select("-password");
       if (!user) {
           return res.status(404).json({ message: "User not found" });
       }
       return res.status(200).json({ user});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/me/profile",async (req, res) => {
    try {
        const user = await UserModel.findById(req.user.id).select("-password");
       if (!user) {
           return res.status(404).json({ message: "User not found" });
       }
       return res.status(200).json({ user});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
})




export default router;
