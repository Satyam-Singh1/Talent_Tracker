import express from "express";
import { 
  createApplication, 
  getAllApplications, 
  getKanbanData, 
  updateApplicationStatus, 
  updateApplication,
  deleteApplication,
  getApplicationById 
} from "../Controller/application.controller.js";
import { protectRoute } from "../Middleware/auth.middleware.js";

const router = express.Router();

// Apply authentication middleware to all routes
router.use(protectRoute);

// Application CRUD routes
router.post("/", createApplication);
router.get("/", getAllApplications);
router.get("/kanban", getKanbanData);
router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.patch("/:id/status", updateApplicationStatus);
router.delete("/:id", deleteApplication);

export default router;