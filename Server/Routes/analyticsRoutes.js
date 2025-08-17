import express from "express";
import { 
  getDashboardAnalytics, 
  getPipelineStats, 
  getRoleStats 
} from "../Controller/analytics.controller.js";
import { protectRoute } from "../Middleware/auth.middleware.js";

const router = express.Router();

// Apply authentication middleware
router.use(protectRoute);

// Analytics routes
router.get("/dashboard", getDashboardAnalytics);
router.get("/pipeline", getPipelineStats);
router.get("/roles", getRoleStats);

export default router;