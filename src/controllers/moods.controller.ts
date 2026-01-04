import { Request, Response } from "express";
import MoodEntry from "../models/MoodEntry";

interface AuthRequest extends Request {
  userId?: string;
}

// GET /api/moods
export const getMoods = async (req: AuthRequest, res: Response) => {
  try {
    const moods = await MoodEntry.find({ userId: req.userId }).sort({
      createdAt: -1
    });

    res.json(moods);
  } catch (error) {
    res.status(500).json({ message: "Error fetching moods" });
  }
};

// POST /api/moods
export const createMood = async (req: AuthRequest, res: Response) => {
  try {
    const { mood, note } = req.body;

    if (!mood) {
      return res.status(400).json({ message: "Mood is required" });
    }

    const newMood = await MoodEntry.create({
      userId: req.userId,
      mood,
      note
    });

    res.status(201).json(newMood);
  } catch (error) {
    res.status(500).json({ message: "Error creating mood" });
  }
};

// PUT /api/moods/:id
export const updateMood = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { mood, note } = req.body;

    const updatedMood = await MoodEntry.findOneAndUpdate(
      { _id: id, userId: req.userId },
      { mood, note },
      { new: true }
    );

    if (!updatedMood) {
      return res.status(404).json({ message: "Mood not found" });
    }

    res.json(updatedMood);
  } catch (error) {
    res.status(500).json({ message: "Error updating mood" });
  }
};

// DELETE /api/moods/:id
export const deleteMood = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const deletedMood = await MoodEntry.findOneAndDelete({
      _id: id,
      userId: req.userId
    });

    if (!deletedMood) {
      return res.status(404).json({ message: "Mood not found" });
    }

    res.json({ message: "Mood deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting mood" });
  }
};