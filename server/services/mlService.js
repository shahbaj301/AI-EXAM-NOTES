import axios from "axios";

export const getMLRecommendation = async (quizData) => {
  try {
    const mlServiceUrl = process.env.ML_SERVICE_URL || "http://localhost:8000";

    const response = await axios.post(`${mlServiceUrl}/predict`, quizData, {
      timeout: 10000,
    });

    return response.data;
  } catch (error) {
    console.error("ML Service Error:", error.message);

    return {
      success: false,
      learningLevel: "Moderate",
      recommendedAction: "Revise weak topics and attempt the quiz again",
      nextDifficulty: "Easy",
      weaknessProbability: 60,
      examReadiness: quizData.accuracy || 50,
      suggestedSteps: [
        "Revise generated notes",
        "Practice weak topics",
        "Attempt quiz again",
        "Track your performance from dashboard",
      ],
    };
  }
};