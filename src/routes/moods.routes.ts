import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware";
import {
  createMood,
  getMoods,
  updateMood,
  deleteMood
} from "../controllers/moods.controller";

const router = Router();

router.use(authMiddleware);

router.get("/", getMoods);
router.post("/", createMood);
router.put("/:id", updateMood);
router.delete("/:id", deleteMood);

export default router;