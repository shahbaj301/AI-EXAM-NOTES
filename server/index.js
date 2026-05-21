
import dotenv from "dotenv"
import express from "express"
import connectDB from "./utils/connectdb.js";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
import cors from "cors"
import userRouter from "./routes/user.route.js";
import notesRouter from "./routes/generate.route.js";
import pdfRouter from "./routes/pdf.route.js";
import creditRouter from "./routes/credits.route.js";
import { stripeWebhook } from "./controllers/credits.controller.js";
import quizRouter from "./routes/quizRoutes.js";
import dashboardrouter from "./routes/dashboard.routes.js";
dotenv.config()


const app=express();
const allowedOrigins = [
    "http://localhost:5173",
    "https://ai-exam-notesclient.onrender.com",
    "https://ai-exam-notesclients.onrender.com",
    process.env.CLIENT_URL
].filter(Boolean);


app.post(
    "/api/credits/webhook",
    express.raw({type:"application/json"}),
    stripeWebhook
);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials:true,
    methods:["GET","POST","PUT","DELETE","OPTIONS"]
}))
app.use(express.json())
app.use(cookieParser())

const PORT=process.env.PORT||6000;

app.get("/",(req,res)=>{
    return res.json({message:"Server Started"})
});

app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/notes",notesRouter)
app.use("/api/pdf",pdfRouter)
app.use("/api/credit",creditRouter);
app.use("/api/quiz",quizRouter)
app.use("/api/dashboard",dashboardrouter)




app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
    connectDB()
});
