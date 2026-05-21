import express from "express"
import isAuth from "../middleware/isAuth.js"
import { pdfDownload } from "../controllers/pdf.controller.js"
// import { getMyNotes, getSingleNotes } from "../controllers/notes.controller.js"



const pdfRouter = express.Router()


pdfRouter.post("/generate-pdf",isAuth,pdfDownload)
// notesRouter.get("/getnotes", isAuth,getMyNotes)
// notesRouter.get("/:id" , isAuth , getSingleNotes)

export default pdfRouter