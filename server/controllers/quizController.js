// import QuizAttempt from "../models/QuizAttempt.js";
// import TopicProgress from "../models/TopicProgress.js";
// import { generateGeminiResponse } from "../services/gemini.services.js";

// export const generateQuiz = async (req, res) => {
//   try {
//     const { notes } = req.body;

//     if (!notes) {
//       return res.status(400).json({ message: "Notes required" });
//     }

//     const prompt = `
// Generate 5 MCQs from the following notes.

// RULES:
// - Return ONLY valid JSON
// - No explanation text
// - Include a topic field for each question
// - Output must be an array

// FORMAT:
// [
//   {
//     "question": "string",
//     "options": ["string", "string", "string", "string"],
//     "answer": "string",
//     "topic": "string"
//   }
// ]

// NOTES:
// ${typeof notes === "string" ? notes : JSON.stringify(notes)}
// `;

//     const response = await generateGeminiResponse(prompt);

//     console.log("RAW QUIZ RESPONSE:", response);

//     const quiz = response;

//     if (!Array.isArray(quiz) || quiz.length === 0) {
//       return res.status(500).json({
//         message: "Invalid quiz format from AI",
//         data: response,
//       });
//     }

//     return res.status(200).json({ quiz });
//   } catch (err) {
//     console.error("QUIZ ERROR:", err.message);
//     return res.status(500).json({
//       message: err.message || "Quiz generation failed",
//     });
//   }
// };

// export const saveQuizAttempt = async (req, res) => {
//   try {
//     const { topic, score, total, weakTopics, topicStats, noteId } = req.body;

//     if (score === undefined || !total) {
//       return res.status(400).json({ message: "Invalid quiz result data" });
//     }

//     const accuracy = Math.round((score / total) * 100);

//     const attempt = await QuizAttempt.create({
//       userId: req.user.id,
//       noteId: noteId || null,
//       topic: topic || "General",
//       score,
//       total,
//       accuracy,
//       weakTopics: weakTopics || {},
//       topicStats: topicStats || {},
//     });

//     if (topicStats && typeof topicStats === "object") {
//       for (const topicName in topicStats) {
//         const stats = topicStats[topicName];

//         let progress = await TopicProgress.findOne({
//           userId: req.user.id,
//           topic: topicName,
//         });

//         if (!progress) {
//           progress = new TopicProgress({
//             userId: req.user.id,
//             topic: topicName,
//           });
//         }

//         progress.totalAttempts += 1;
//         progress.correctCount += stats.correct || 0;
//         progress.wrongCount += stats.wrong || 0;

//         const totalAnswered = progress.correctCount + progress.wrongCount;

//         progress.accuracy =
//           totalAnswered > 0
//             ? Math.round((progress.correctCount / totalAnswered) * 100)
//             : 0;

//         if (progress.accuracy < 50) {
//           progress.status = "weak";
//           progress.weakCount = 3;
//         } else if (progress.accuracy < 75) {
//           progress.status = "improving";
//           progress.weakCount = 2;
//         } else if (progress.accuracy < 90) {
//           progress.status = "strong";
//           progress.weakCount = 1;
//         } else {
//           progress.status = "strong";
//           progress.weakCount = 0;
//         }

//         await progress.save();
//       }
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Quiz attempt saved and topic progress updated successfully",
//       attempt,
//     });
//   } catch (error) {
//     console.error("Save quiz attempt error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Failed to save quiz attempt",
//     });
//   }
// };


import QuizAttempt from "../models/QuizAttempt.js";
import TopicProgress from "../models/TopicProgress.js";
import { generateGeminiResponse } from "../services/gemini.services.js";
import { getMLRecommendation } from "../services/mlService.js";

const normalizeQuizResponse = (response) => {
  const quiz = Array.isArray(response)
    ? response
    : response?.quiz || response?.questions || response?.data?.quiz;

  if (!Array.isArray(quiz)) {
    return [];
  }

  return quiz
    .map((question) => ({
      question: String(question?.question || "").trim(),
      options: Array.isArray(question?.options)
        ? question.options.map((option) => String(option).trim()).filter(Boolean)
        : [],
      answer: String(question?.answer || "").trim(),
      topic: String(question?.topic || "General").trim() || "General",
    }))
    .filter(
      (question) =>
        question.question &&
        question.options.length >= 2 &&
        question.answer &&
        question.options.includes(question.answer)
    );
};

export const generateQuiz = async (req, res) => {
  try {
    const { notes } = req.body;

    if (!notes) {
      return res.status(400).json({ message: "Notes required" });
    }

    const prompt = `
Generate 5 MCQs from the following notes.

RULES:
- Return ONLY valid JSON
- No explanation text
- Include a topic field for each question
- Output must be an array

FORMAT:
[
  {
    "question": "string",
    "options": ["string", "string", "string", "string"],
    "answer": "string",
    "topic": "string"
  }
]

NOTES:
${typeof notes === "string" ? notes : JSON.stringify(notes)}
`;

    const response = await generateGeminiResponse(prompt);

    // console.log("RAW QUIZ RESPONSE:", response);

    const quiz = normalizeQuizResponse(response);

    if (!Array.isArray(quiz) || quiz.length === 0) {
      return res.status(500).json({
        message: "Invalid quiz format from AI",
        data: response,
      });
    }

    return res.status(200).json({ quiz });
  } catch (err) {
    console.error("QUIZ ERROR:", err.message);
    return res.status(500).json({
      message: err.message || "Quiz generation failed",
    });
  }
};

export const saveQuizAttempt = async (req, res) => {
  try {
    const {
      topic,
      subject,
      difficulty,
      score,
      total,
      weakTopics,
      topicStats,
      noteId,
      timeTaken,
      attemptsCount,
    } = req.body;

    if (score === undefined || !total) {
      return res.status(400).json({ message: "Invalid quiz result data" });
    }

    const accuracy = Math.round((score / total) * 100);

    let wrongTopicsList = [];

    if (topicStats && typeof topicStats === "object") {
      wrongTopicsList = Object.keys(topicStats).filter((topicName) => {
        return topicStats[topicName]?.wrong > 0;
      });
    } else if (weakTopics && typeof weakTopics === "object") {
      wrongTopicsList = Object.keys(weakTopics);
    }

    wrongTopicsList = [...new Set(wrongTopicsList)];

    const mlInput = {
      accuracy,
      correctAnswers: score,
      wrongAnswers: total - score,
      totalQuestions: total,
      timeTaken: timeTaken || 0,
      attemptsCount: attemptsCount || 1,
      difficulty: difficulty || "Medium",
      wrongTopics: wrongTopicsList,
      topic: topic || "General",
      subject: subject || "General",
    };

    const mlPrediction = await getMLRecommendation(mlInput);

    const attempt = await QuizAttempt.create({
      userId: req.user.id,
      noteId: noteId || null,
      topic: topic || "General",
      subject: subject || "General",
      difficulty: difficulty || "Medium",
      score,
      total,
      accuracy,
      timeTaken: timeTaken || 0,
      attemptsCount: attemptsCount || 1,
      weakTopics: weakTopics || {},
      topicStats: topicStats || {},
      wrongTopicsList,
      mlPrediction: {
        learningLevel: mlPrediction.learningLevel,
        recommendedAction: mlPrediction.recommendedAction,
        nextDifficulty: mlPrediction.nextDifficulty,
        weaknessProbability: mlPrediction.weaknessProbability,
        examReadiness: mlPrediction.examReadiness,
        suggestedSteps: mlPrediction.suggestedSteps || [],
      },
    });

    if (topicStats && typeof topicStats === "object") {
      for (const topicName in topicStats) {
        const stats = topicStats[topicName];

        let progress = await TopicProgress.findOne({
          userId: req.user.id,
          topic: topicName,
        });

        if (!progress) {
          progress = new TopicProgress({
            userId: req.user.id,
            topic: topicName,
          });
        }

        progress.totalAttempts += 1;
        progress.correctCount += stats.correct || 0;
        progress.wrongCount += stats.wrong || 0;

        const totalAnswered = progress.correctCount + progress.wrongCount;

        progress.accuracy =
          totalAnswered > 0
            ? Math.round((progress.correctCount / totalAnswered) * 100)
            : 0;

        if (progress.accuracy < 50) {
          progress.status = "weak";
          progress.weakCount = 3;
        } else if (progress.accuracy < 75) {
          progress.status = "improving";
          progress.weakCount = 2;
        } else if (progress.accuracy < 90) {
          progress.status = "strong";
          progress.weakCount = 1;
        } else {
          progress.status = "strong";
          progress.weakCount = 0;
        }

        await progress.save();
      }
    }

    return res.status(201).json({
      success: true,
      message: "Quiz attempt saved, topic progress updated, and ML recommendation generated successfully",
      attempt,
      recommendation: attempt.mlPrediction,
    });
  } catch (error) {
    console.error("Save quiz attempt error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to save quiz attempt",
    });
  }
};
