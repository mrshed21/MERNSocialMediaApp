import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import UsersRoutes from "./routes/users.routes.js";
import PostsRoutes from "./routes/Posts.routes.js";
import CommentsRoutes from "./routes/Comments.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 3000;


app.use("/api/users", UsersRoutes);
app.use("/api/posts", PostsRoutes);
app.use("/api/comments", CommentsRoutes);

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => console.log(error));
