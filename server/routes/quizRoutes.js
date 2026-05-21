import express from "express";
import { generateQuiz, saveQuizAttempt } from "../controllers/quizController.js";
import isAuth from "../middleware/isAuth.js";

const quizRouter = express.Router();

quizRouter.post("/generate-quiz", generateQuiz);
quizRouter.post("/save-attempt",isAuth,saveQuizAttempt);


export default quizRouter;