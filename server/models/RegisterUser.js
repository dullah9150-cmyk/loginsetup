import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
}, {
  timestamps: true,
  collection: "registerUsers"
});

const RegisterUser = mongoose.model("RegisterUser", registerSchema);
console.log("RegisterUser model loaded");

export default RegisterUser;
