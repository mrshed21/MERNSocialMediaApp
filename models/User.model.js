import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
     }
});

const UserModel = mongoose.model("User", UserSchema);

export default UserModel;
