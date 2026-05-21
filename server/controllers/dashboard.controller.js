import Notes from "../models/notes.model.js";
import QuizAttempt from "../models/QuizAttempt.js";
import UserModel from "../models/user.model.js";
import TopicProgress from "../models/TopicProgress.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user?._id || req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: user not found",
      });
    }

    const [totalNotes, totalQuizzes, recentNotes, user, weakTopicsData, attempts] =
      await Promise.all([
        Notes.countDocuments({ user: userId }),
        QuizAttempt.countDocuments({ userId }),
        Notes.find({ user: userId })
          .sort({ createdAt: -1 })
          .limit(5)
          .select("topic createdAt"),
        UserModel.findById(userId).select("name credits"),
        TopicProgress.find({
          userId,
          weakCount: { $gt: 0 },
        })
          .sort({ weakCount: -1, accuracy: 1, updatedAt: -1 })
          .select("topic weakCount accuracy status totalAttempts"),
        QuizAttempt.find({ userId }).select("score total"),
      ]);

    let totalScore = 0;
    let totalQuestions = 0;

    attempts.forEach((attempt) => {
      totalScore += attempt.score || 0;
      totalQuestions += attempt.total || 0;
    });

    const overallAccuracy =
      totalQuestions > 0
        ? Math.round((totalScore / totalQuestions) * 100)
        : 0;

    const weakTopicsCount = weakTopicsData.length;

    const latestWeakTopics = {};
    weakTopicsData.forEach((item) => {
      latestWeakTopics[item.topic] = item.weakCount;
    });

    return res.status(200).json({
      success: true,
      stats: {
        totalNotes: totalNotes || 0,
        totalQuizzes: totalQuizzes || 0,
        credits: user?.credits || 0,
        overallAccuracy,
        weakTopicsCount,
        weakTopics: weakTopicsData || [],
        latestWeakTopics,
        recentNotes: recentNotes || [],
        userName: user?.name || "User",
      },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard stats",
      error: error.message,
    });
  }
};