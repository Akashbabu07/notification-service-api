import { Router } from "express";
import auth from "../middlewares/auth.middleware.js";
import limiter from "../middlewares/rateLimiter.middleware.js";
import { create, getAll, read } from "./notification.controller.js";

const router = Router();

router.use(auth);
router.post("/", limiter, create);
router.get("/", getAll);
router.patch("/:id/read", read);

export default router;
