import { Router, Request, Response } from "express";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();

router.get("/profile", authMiddleware, (req: Request, res: Response) => {
  res.json({ message: "Access granted" });
});

export default router;