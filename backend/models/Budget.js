import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  category: { type: String, required: true, trim: true },
  limit: { type: Number, required: true, min: 0.01 },
  month: { type: String, required: true, match: /^\d{4}-\d{2}$/ }
}, { timestamps: true });
schema.index({ userId: 1, category: 1, month: 1 }, { unique: true });
export default mongoose.model("Budget", schema);
