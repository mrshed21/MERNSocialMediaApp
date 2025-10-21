import express from "express";
import CommentModel from "../models/Comments.model.js";
import { authMiddleware } from "../middleware/AuthMiddleware.js";

const router = express.Router();

router.post("/:postId", authMiddleware, async (req, res) => {
  try {
    const post = await CommentModel.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    const newComment = new CommentModel({
      content: req.body.content,
      user: req.user.id,
      post: req.params.postId,
    });
    await newComment.save();

    const populatad = await newComment.populate("user", "name email avatar");
    return res
      .status(201)
      .json({ message: "Comment created successfully", populatad });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



// get all comments for a post
router.get("/:postId", authMiddleware, async (req, res) => {
  try {
    const post = await CommentModel.find(req.params.postId).populate("user", "name email avatar").populate("replies.user").sort({ createdAt: -1 });
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    return res.status(200).json({ message: "Post found", post });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// add reply to a comment
router.post("/:commentId/reply", authMiddleware, async (req, res) => {
  try {
    const {content} = req.body;
    const comment = await CommentModel.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
   comment.replies.push({ content, user: req.user.id });
   await comment.save();
   const populatad = await comment.populate("replies.user", "name email avatar");
   return res.status(201).json({ message: "Reply added successfully", populatad });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


export default router;