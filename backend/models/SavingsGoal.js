import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  targetAmount: { type: Number, required: true, min: 0.01 },
  savedAmount: { type: Number, default: 0, min: 0 },
  targetDate: { type: Date }
}, { timestamps: true });
export default mongoose.model("SavingsGoal", schema);
