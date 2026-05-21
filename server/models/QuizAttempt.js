// import mongoose from "mongoose";

// const quizAttemptSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     noteId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Note",
//       default: null,
//     },
//     topic: {
//       type: String,
//       default: "General",
//     },
//     score: {
//       type: Number,
//       required: true,
//     },
//     total: {
//       type: Number,
//       required: true,
//     },
//     accuracy: {
//       type: Number,
//       required: true,
//     },
//     weakTopics: {
//       type: Map,
//       of: Number,
//       default: {},
//     },
//     topicStats: {
//       type: Map,
//       of: new mongoose.Schema(
//         {
//           correct: { type: Number, default: 0 },
//           wrong: { type: Number, default: 0 },
//         },
//         { _id: false }
//       ),
//       default: {},
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("QuizAttempt", quizAttemptSchema);

import mongoose from "mongoose";

const quizAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    noteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Note",
      default: null,
    },

    topic: {
      type: String,
      default: "General",
    },

    subject: {
      type: String,
      default: "General",
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard", "Mixed"],
      default: "Medium",
    },

    score: {
      type: Number,
      required: true,
    },

    total: {
      type: Number,
      required: true,
    },

    accuracy: {
      type: Number,
      required: true,
    },

    timeTaken: {
      type: Number,
      default: 0, // seconds
    },

    attemptsCount: {
      type: Number,
      default: 1,
    },

    weakTopics: {
      type: Map,
      of: Number,
      default: {},
    },

    topicStats: {
      type: Map,
      of: new mongoose.Schema(
        {
          correct: { type: Number, default: 0 },
          wrong: { type: Number, default: 0 },
        },
        { _id: false }
      ),
      default: {},
    },

    wrongTopicsList: {
      type: [String],
      default: [],
    },

    mlPrediction: {
      learningLevel: {
        type: String,
        default: "Moderate",
      },
      recommendedAction: {
        type: String,
        default: "Revise weak topics and attempt the quiz again",
      },
      nextDifficulty: {
        type: String,
        default: "Easy",
      },
      weaknessProbability: {
        type: Number,
        default: 60,
      },
      examReadiness: {
        type: Number,
        default: 50,
      },
      suggestedSteps: {
        type: [String],
        default: [],
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model("QuizAttempt", quizAttemptSchema);