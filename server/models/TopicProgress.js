import mongoose from "mongoose";

const topicProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    topic: {
      type: String,
      required: true,
      trim: true,
    },
    totalAttempts: {
      type: Number,
      default: 0,
    },
    correctCount: {
      type: Number,
      default: 0,
    },
    wrongCount: {
      type: Number,
      default: 0,
    },
    accuracy: {
      type: Number,
      default: 0,
    },
    weakCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["weak", "improving", "strong"],
      default: "weak",
    },
  },
  { timestamps: true }
);

topicProgressSchema.index({ userId: 1, topic: 1 }, { unique: true });

export default mongoose.model("TopicProgress", topicProgressSchema);