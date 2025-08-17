import express from "express";
import { signup , login , checkAuth} from "../Controller/auth.controller.js";
import { protectRoute } from "../Middleware/auth.middleware.js";
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/check", protectRoute, checkAuth);
export default router;