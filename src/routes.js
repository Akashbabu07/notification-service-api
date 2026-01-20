import { Router } from "express";
import authRoutes from "./auth/auth.route.js";
import notificationRoutes from "./notifications/notification.routes.js"
const router = Router();

router.use("/auth", authRoutes);
router.use("/notifications", notificationRoutes);

export default router;
