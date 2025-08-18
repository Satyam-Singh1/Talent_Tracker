import express from "express";
import { signup , login ,logout, checkAuth} from "../Controller/auth.controller.js";
import { protectRoute } from "../Middleware/auth.middleware.js";
const router = express.Router();

router.post("/signup", signup);
router.post("/logout", protectRoute, (req, res) => {
    res.clearCookie("jwt");
    res.status(200).json({ message: "Logout successful" });
})
router.post("/login", login);
router.get("/check", protectRoute, checkAuth);
export default router;