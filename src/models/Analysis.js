import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    concerns: [
      {
        type: { type: String, required: true }, // e.g., Acne, Blackheads, Redness
        confidence: { type: Number, required: true }, // e.g., 92.5
      },
    ],
    summary: {
      type: String,
      default: "",
    },
    dayLabel: {
      type: String,
      enum: ["Day 1", "Day 5", "Day 10", "General"],
      default: "General",
    },
    recommendations: [
      {
        name: String,
        category: String,
        ingredients: String,
        reason: String,
      },
    ],
  },
  { timestamps: true }
);

const Analysis =
  mongoose.models.Analysis || mongoose.model("Analysis", analysisSchema);

export default Analysis;