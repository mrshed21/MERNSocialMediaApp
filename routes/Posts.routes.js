import express from "express";
import PostModel from "../models/Posts.model.js";
import { authMiddleware } from "../middleware/AuthMiddleware.js";
import cloudinary from "../utils/cloudinary.js";


const router = express.Router();


router.post("/",authMiddleware,async (req, res) => {
    try {
        const { image, content } = req.body;
        let image_url = "";
        if (image) {
            const result = await cloudinary.uploader.upload(image, { folder: "posts" , });
            image_url = result.secure_url;
        }
        const newPost = new PostModel({ 
            image:image_url,
            content,
            user: req.user.id
        });        
        await newPost.save();
        return res.status(201).json({ message: "Post created successfully" ,newPost});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/",async (req, res) => {
    try {
        const posts = await PostModel.find().populate("user" , "name email avatar").populate("likes").sort({ createdAt: -1 });
        return res.status(200).json({ posts });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


router.put("/:id",authMiddleware,async (req, res) => {
    try {
        const post = await PostModel.findById(req.params.id)
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        if (post.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }
        post.content = req.body.content || post.content;
        post.image = req.body.image || post.image;
        await post.save();
        return res.status(200).json({ message: "Post updated successfully" ,post});
        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.delete("/:id",authMiddleware,async (req, res) => {
    try {
        const post = await PostModel.findById(req.params.id);
        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }
        if (post.user.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }
        await post.deleteOne();
        return res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


export default router;
