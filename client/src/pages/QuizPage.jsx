// import { useLocation, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { generateQuiz, saveQuizAttempt } from "../services/api.js";

// const QuizPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const notes = location.state?.notes || "";
//   const topic = location.state?.topic || "General";
//   const noteId = location.state?.noteId || null;

//   const [quiz, setQuiz] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [currentQ, setCurrentQ] = useState(0);
//   const [selectedAnswers, setSelectedAnswers] = useState({});
//   const [resultData, setResultData] = useState(null);
//   const [showResult, setShowResult] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchQuiz = async () => {
//       try {
//         if (!notes) {
//           setError("Notes not found. Please open notes first.");
//           setLoading(false);
//           return;
//         }

//         const res = await generateQuiz(notes);
//         console.log("QUIZ API RESPONSE:", res);

//         const quizData = res?.quiz;

//         if (!Array.isArray(quizData) || quizData.length === 0) {
//           setError("Quiz data not found or invalid.");
//           return;
//         }

//         setQuiz(quizData);
//       } catch (err) {
//         console.error("Quiz fetch error:", err);
//         setError(
//           err?.response?.data?.message ||
//             err?.message ||
//             "Failed to generate quiz"
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchQuiz();
//   }, [notes]);

//   const calculateResult = async () => {
//     let score = 0;
//     const weakTopics = {};
//     const topicStats = {};

//     quiz.forEach((q, index) => {
//       const topicName = q.topic || topic || "General";

//       if (!topicStats[topicName]) {
//         topicStats[topicName] = { correct: 0, wrong: 0 };
//       }

//       if (selectedAnswers[index] === q.answer) {
//         score++;
//         topicStats[topicName].correct += 1;
//       } else {
//         topicStats[topicName].wrong += 1;
//         weakTopics[topicName] = (weakTopics[topicName] || 0) + 1;
//       }
//     });

//     const resultPayload = {
//       score,
//       total: quiz.length,
//       weakTopics,
//       topicStats,
//       topic,
//       noteId,
//     };

//     try {
//       await saveQuizAttempt(resultPayload);
//     } catch (error) {
//       console.error("Save quiz attempt failed:", error);
//     }

//     setResultData(resultPayload);
//     setShowResult(true);
//   };

//   const handleNext = () => {
//     if (currentQ + 1 < quiz.length) {
//       setCurrentQ((prev) => prev + 1);
//     } else {
//       calculateResult();
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen text-xl font-semibold">
//         Loading Quiz...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-red-100 to-orange-100 p-6">
//         <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg text-center">
//           <h2 className="text-2xl font-bold text-red-600 mb-3">Quiz Error</h2>
//           <p className="text-gray-700 mb-6">{error}</p>
//           <button
//             onClick={() => navigate(-1)}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
//           >
//             Go Back
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!quiz.length || !quiz[currentQ]) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-lg font-medium">
//         No quiz available.
//       </div>
//     );
//   }

//   if (showResult && resultData) {
//     const percentage = Math.round((resultData.score / resultData.total) * 100);
//     const weakTopicEntries = Object.entries(resultData.weakTopics || {});
//     const hasWeakTopics = weakTopicEntries.length > 0;

//     let performanceLabel = "Needs Improvement";
//     let performanceColor = "text-red-600";
//     let progressColor = "bg-red-500";

//     if (percentage >= 80) {
//       performanceLabel = "Excellent";
//       performanceColor = "text-green-600";
//       progressColor = "bg-green-500";
//     } else if (percentage >= 60) {
//       performanceLabel = "Good";
//       performanceColor = "text-yellow-600";
//       progressColor = "bg-yellow-500";
//     }

//     return (
//       <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-100 to-emerald-100 px-4 py-10 flex items-center justify-center">
//         <div className="w-full max-w-3xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/50 p-6 md:p-8">
//           <div className="text-center mb-8">
//             <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white flex items-center justify-center text-2xl shadow-lg">
//               🧠
//             </div>
//             <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
//               Quiz Result
//             </h1>
//             <p className="mt-2 text-gray-600">
//               Here is your performance summary and revision guidance
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
//             <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-5 shadow-sm">
//               <p className="text-sm text-gray-500 mb-1">Final Score</p>
//               <h2 className="text-3xl font-bold text-gray-800">
//                 {resultData.score} / {resultData.total}
//               </h2>
//             </div>

//             <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-green-100 p-5 shadow-sm">
//               <p className="text-sm text-gray-500 mb-1">Accuracy</p>
//               <h2 className="text-3xl font-bold text-gray-800">
//                 {percentage}%
//               </h2>
//             </div>

//             <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 border border-yellow-100 p-5 shadow-sm">
//               <p className="text-sm text-gray-500 mb-1">Performance</p>
//               <h2 className={`text-2xl font-bold ${performanceColor}`}>
//                 {performanceLabel}
//               </h2>
//             </div>
//           </div>

//           <div className="mb-8">
//             <div className="flex items-center justify-between mb-2">
//               <p className="text-sm font-medium text-gray-600">
//                 Performance Overview
//               </p>
//               <p className="text-sm text-gray-500">{percentage}%</p>
//             </div>
//             <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
//               <div
//                 className={`h-full ${progressColor} rounded-full transition-all duration-500`}
//                 style={{ width: `${percentage}%` }}
//               />
//             </div>
//           </div>

//           <div className="rounded-2xl bg-white border border-gray-200 shadow-sm p-5 mb-6">
//             <div className="flex items-center gap-2 mb-4">
//               <span className="text-xl">⚠️</span>
//               <h3 className="text-xl font-semibold text-gray-800">
//                 Weak Topic Analysis
//               </h3>
//             </div>

//             {!hasWeakTopics ? (
//               <div className="rounded-xl bg-green-50 border border-green-100 p-4">
//                 <p className="text-green-700 font-medium">
//                   Great work! You did not show any major weak area in this quiz.
//                 </p>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 <div className="flex flex-wrap gap-3">
//                   {weakTopicEntries.map(([item, count]) => (
//                     <div
//                       key={item}
//                       className="px-4 py-2 rounded-full bg-red-50 border border-red-200 text-red-700 text-sm font-medium shadow-sm"
//                     >
//                       {item} • {count} mistake{count > 1 ? "s" : ""}
//                     </div>
//                   ))}
//                 </div>

//                 <div className="rounded-xl bg-orange-50 border border-orange-100 p-4">
//                   <p className="text-gray-700 leading-relaxed">
//                     You should revise{" "}
//                     <span className="font-semibold text-red-600">
//                       {weakTopicEntries.map(([item]) => item).join(", ")}
//                     </span>{" "}
//                     first.
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//             <button
//               onClick={() => window.location.reload()}
//               className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:scale-[1.02] transition-all duration-200"
//             >
//               🔄 Retry Quiz
//             </button>

//             <button
//               onClick={() => navigate("/")}
//               className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-gray-800 font-semibold border border-gray-300 shadow hover:bg-gray-50 transition-all duration-200"
//             >
//               Go to Dashboard
//             </button>

//             <button
//               onClick={() => navigate("/history")}
//               className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-gray-800 font-semibold border border-gray-300 shadow hover:bg-gray-50 transition-all duration-200"
//             >
//               Back to History
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const q = quiz[currentQ];

//   return (
//     <div className="min-h-screen bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center p-4">
//       <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl">
//         <div className="flex justify-between mb-4 text-sm text-gray-500">
//           <span>Question {currentQ + 1}</span>
//           <span>Total: {quiz.length}</span>
//         </div>

//         <h2 className="text-lg font-semibold mb-4">{q.question}</h2>

//         <div className="space-y-3">
//           {q.options?.map((opt, index) => {
//             const isSelected = selectedAnswers[currentQ] === opt;

//             return (
//               <button
//                 key={index}
//                 onClick={() =>
//                   setSelectedAnswers((prev) => ({
//                     ...prev,
//                     [currentQ]: opt,
//                   }))
//                 }
//                 className={`w-full text-left px-4 py-2 rounded-lg border transition ${
//                   isSelected
//                     ? "bg-blue-500 text-white border-blue-500"
//                     : "bg-gray-100 hover:bg-gray-200"
//                 }`}
//               >
//                 {opt}
//               </button>
//             );
//           })}
//         </div>

//         <button
//           onClick={handleNext}
//           disabled={!selectedAnswers[currentQ]}
//           className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg shadow disabled:opacity-50"
//         >
//           {currentQ + 1 === quiz.length ? "Finish Quiz" : "Next Question"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default QuizPage;



import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { generateQuiz, saveQuizAttempt } from "../services/api.js";

const quizRequestCache = new Map();

const getQuizCacheKey = (notes) => {
  if (typeof notes === "string") {
    return notes;
  }

  try {
    return JSON.stringify(notes);
  } catch {
    return String(notes);
  }
};

const loadQuizForNotes = (notes) => {
  const cacheKey = getQuizCacheKey(notes);
  const cachedRequest = quizRequestCache.get(cacheKey);

  if (cachedRequest) {
    return cachedRequest;
  }

  const request = generateQuiz(notes)
    .then((res) => {
      const quizData = res?.quiz || res?.data?.quiz;

      if (!Array.isArray(quizData) || quizData.length === 0) {
        throw new Error(res?.message || "Quiz data not found or invalid.");
      }

      return quizData;
    })
    .catch((error) => {
      quizRequestCache.delete(cacheKey);
      throw error;
    });

  quizRequestCache.set(cacheKey, request);
  return request;
};

const QuizPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const notes = location.state?.notes || "";
  const topic = location.state?.topic || "General";
  const noteId = location.state?.noteId || null;

  // Optional values. Agar notes page se ye values nahi aa rahi hain, default use hoga.
  const subject = location.state?.subject || "General";
  const difficulty = location.state?.difficulty || "Medium";

  const [quiz, setQuiz] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingResult, setSavingResult] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [resultData, setResultData] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");
  const [quizStartTime, setQuizStartTime] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchQuiz = async () => {
      try {
        if (!notes) {
          if (active) {
            setError("Notes not found. Please open notes first.");
            setLoading(false);
          }
          return;
        }

        const quizData = await loadQuizForNotes(notes);
        console.log("QUIZ API RESPONSE:", quizData);

        if (!active) {
          return;
        }

        setQuiz(quizData);
        setQuizStartTime(Date.now());
      } catch (err) {
        console.error("Quiz fetch error:", err);
        if (active) {
          setError(
            err?.response?.data?.message ||
              err?.message ||
              "Failed to generate quiz"
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchQuiz();

    return () => {
      active = false;
    };
  }, [notes]);

  const calculateResult = async () => {
    let score = 0;
    const weakTopics = {};
    const topicStats = {};

    quiz.forEach((q, index) => {
      const topicName = q.topic || topic || "General";

      if (!topicStats[topicName]) {
        topicStats[topicName] = { correct: 0, wrong: 0 };
      }

      if (selectedAnswers[index] === q.answer) {
        score++;
        topicStats[topicName].correct += 1;
      } else {
        topicStats[topicName].wrong += 1;
        weakTopics[topicName] = (weakTopics[topicName] || 0) + 1;
      }
    });

    const timeTaken = quizStartTime
      ? Math.floor((Date.now() - quizStartTime) / 1000)
      : 0;

    const accuracy = Math.round((score / quiz.length) * 100);

    const resultPayload = {
      score,
      total: quiz.length,
      weakTopics,
      topicStats,
      topic,
      subject,
      difficulty,
      noteId,
      timeTaken,
      attemptsCount: 1,
    };

    try {
      setSavingResult(true);

      const saveResponse = await saveQuizAttempt(resultPayload);

      // Ye dono format handle karega:
      // 1. direct response
      // 2. axios response.data
      const savedData = saveResponse?.data || saveResponse;

      const recommendation =
        savedData?.recommendation ||
        savedData?.attempt?.mlPrediction ||
        null;

      setResultData({
        ...resultPayload,
        accuracy,
        recommendation,
      });

      setShowResult(true);
    } catch (error) {
      console.error("Save quiz attempt failed:", error);

      // Agar backend/ML fail bhi ho jaye, result user ko show hoga.
      setResultData({
        ...resultPayload,
        accuracy,
        recommendation: null,
      });

      setShowResult(true);
    } finally {
      setSavingResult(false);
    }
  };

  const handleNext = () => {
    if (currentQ + 1 < quiz.length) {
      setCurrentQ((prev) => prev + 1);
    } else {
      calculateResult();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading Quiz...
      </div>
    );
  }

  if (savingResult) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Saving result and generating ML recommendation...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-red-100 to-orange-100 p-6">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-3">Quiz Error</h2>
          <p className="text-gray-700 mb-6">{error}</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!quiz.length || !quiz[currentQ]) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg font-medium">
        No quiz available.
      </div>
    );
  }

  if (showResult && resultData) {
    const percentage = Math.round((resultData.score / resultData.total) * 100);
    const weakTopicEntries = Object.entries(resultData.weakTopics || {});
    const hasWeakTopics = weakTopicEntries.length > 0;
    const recommendation = resultData.recommendation;

    let performanceLabel = "Needs Improvement";
    let performanceColor = "text-red-600";
    let progressColor = "bg-red-500";

    if (percentage >= 80) {
      performanceLabel = "Excellent";
      performanceColor = "text-green-600";
      progressColor = "bg-green-500";
    } else if (percentage >= 60) {
      performanceLabel = "Good";
      performanceColor = "text-yellow-600";
      progressColor = "bg-yellow-500";
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-100 to-emerald-100 px-4 py-10 flex items-center justify-center">
        <div className="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/50 p-6 md:p-8">
          <div className="text-center mb-8">
            <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white flex items-center justify-center text-2xl shadow-lg">
              🧠
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Quiz Result
            </h1>

            <p className="mt-2 text-gray-600">
              Here is your performance summary, weak topic analysis and ML-based learning recommendation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-5 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">Final Score</p>
              <h2 className="text-3xl font-bold text-gray-800">
                {resultData.score} / {resultData.total}
              </h2>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-green-100 p-5 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">Accuracy</p>
              <h2 className="text-3xl font-bold text-gray-800">
                {percentage}%
              </h2>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 border border-yellow-100 p-5 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">Performance</p>
              <h2 className={`text-2xl font-bold ${performanceColor}`}>
                {performanceLabel}
              </h2>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-violet-50 border border-purple-100 p-5 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">Time Taken</p>
              <h2 className="text-3xl font-bold text-gray-800">
                {Math.floor((resultData.timeTaken || 0) / 60)}m{" "}
                {(resultData.timeTaken || 0) % 60}s
              </h2>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-600">
                Performance Overview
              </p>
              <p className="text-sm text-gray-500">{percentage}%</p>
            </div>

            <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${progressColor} rounded-full transition-all duration-500`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-gray-200 shadow-sm p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">⚠️</span>
              <h3 className="text-xl font-semibold text-gray-800">
                Weak Topic Analysis
              </h3>
            </div>

            {!hasWeakTopics ? (
              <div className="rounded-xl bg-green-50 border border-green-100 p-4">
                <p className="text-green-700 font-medium">
                  Great work! You did not show any major weak area in this quiz.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-3">
                  {weakTopicEntries.map(([item, count]) => (
                    <div
                      key={item}
                      className="px-4 py-2 rounded-full bg-red-50 border border-red-200 text-red-700 text-sm font-medium shadow-sm"
                    >
                      {item} • {count} mistake{count > 1 ? "s" : ""}
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-orange-50 border border-orange-100 p-4">
                  <p className="text-gray-700 leading-relaxed">
                    You should revise{" "}
                    <span className="font-semibold text-red-600">
                      {weakTopicEntries.map(([item]) => item).join(", ")}
                    </span>{" "}
                    first.
                  </p>
                </div>
              </div>
            )}
          </div>

          {recommendation ? (
            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 border border-indigo-100 shadow-sm p-5 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">🤖</span>
                <h3 className="text-xl font-semibold text-gray-800">
                  ML-Based Personalized Recommendation
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                <div className="rounded-xl bg-white border border-indigo-100 p-4">
                  <p className="text-sm text-gray-500">Learning Level</p>
                  <h4 className="text-xl font-bold text-indigo-700">
                    {recommendation.learningLevel}
                  </h4>
                </div>

                <div className="rounded-xl bg-white border border-indigo-100 p-4">
                  <p className="text-sm text-gray-500">Next Difficulty</p>
                  <h4 className="text-xl font-bold text-blue-700">
                    {recommendation.nextDifficulty}
                  </h4>
                </div>

                <div className="rounded-xl bg-white border border-indigo-100 p-4">
                  <p className="text-sm text-gray-500">Exam Readiness</p>
                  <h4 className="text-xl font-bold text-purple-700">
                    {recommendation.examReadiness}%
                  </h4>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-indigo-100 p-4 mb-4">
                <p className="text-sm text-gray-500 mb-1">Recommended Action</p>
                <p className="text-gray-800 font-medium">
                  {recommendation.recommendedAction}
                </p>
              </div>

              <div className="rounded-xl bg-white border border-indigo-100 p-4">
                <p className="text-sm text-gray-500 mb-3">Suggested Study Steps</p>

                <ul className="space-y-2">
                  {recommendation.suggestedSteps?.map((step, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-gray-700"
                    >
                      <span className="font-bold text-indigo-600">
                        {index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 rounded-xl bg-white/70 border border-indigo-100 p-4">
                <p className="text-sm text-gray-600">
                  Weakness Probability:{" "}
                  <span className="font-bold text-red-600">
                    {recommendation.weaknessProbability}%
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-yellow-50 border border-yellow-100 p-5 mb-6">
              <p className="text-yellow-700 font-medium">
                ML recommendation is not available right now, but your quiz result has been calculated successfully.
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:scale-[1.02] transition-all duration-200"
            >
              🔄 Retry Quiz
            </button>

            <button
              onClick={() => navigate("/")}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-gray-800 font-semibold border border-gray-300 shadow hover:bg-gray-50 transition-all duration-200"
            >
              Go to Dashboard
            </button>

            <button
              onClick={() => navigate("/history")}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-gray-800 font-semibold border border-gray-300 shadow hover:bg-gray-50 transition-all duration-200"
            >
              Back to History
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = quiz[currentQ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl">
        <div className="flex justify-between mb-4 text-sm text-gray-500">
          <span>Question {currentQ + 1}</span>
          <span>Total: {quiz.length}</span>
        </div>

        <h2 className="text-lg font-semibold mb-4">{q.question}</h2>

        <div className="space-y-3">
          {q.options?.map((opt, index) => {
            const isSelected = selectedAnswers[currentQ] === opt;

            return (
              <button
                key={index}
                onClick={() =>
                  setSelectedAnswers((prev) => ({
                    ...prev,
                    [currentQ]: opt,
                  }))
                }
                className={`w-full text-left px-4 py-2 rounded-lg border transition ${
                  isSelected
                    ? "bg-blue-500 text-white border-blue-500"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          disabled={!selectedAnswers[currentQ]}
          className="mt-6 w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-lg shadow disabled:opacity-50"
        >
          {currentQ + 1 === quiz.length ? "Finish Quiz" : "Next Question"}
        </button>
      </div>
    </div>
  );
};

export default QuizPage;
