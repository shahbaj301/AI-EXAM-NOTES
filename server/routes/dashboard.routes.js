import express from "express";
import isAuth from "../middleware/isAuth.js";
import { getDashboardStats } from "../controllers/dashboard.controller.js";

const dashboardrouter = express.Router();

dashboardrouter.get("/stats", isAuth, getDashboardStats);

export default dashboardrouter;