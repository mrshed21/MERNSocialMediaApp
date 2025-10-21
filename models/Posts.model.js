import mongoose from "mongoose";


const PostSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" , required: true },
    content: { type: String },
    image: { type: String },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, {
    timestamps: true
})

const PostModel = mongoose.model("Post", PostSchema)

export default PostModel
