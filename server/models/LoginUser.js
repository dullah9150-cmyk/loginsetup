import mongoose from "mongoose";

const loginUserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
  },
  {
    timestamps: true,
    collection: "loginUsers" // separate collection for login
  }
);

const LoginUser = mongoose.model("LoginUser", loginUserSchema);

console.log("LoginUser model loaded");

export default LoginUser;
