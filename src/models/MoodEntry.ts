import { Schema, model, Types } from "mongoose";

const moodEntrySchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      ref: "User",
      required: true
    },
    mood: {
      type: String,
      enum: ["happy", "neutral", "sad"],
      required: true
    },
    note: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

export default model("MoodEntry", moodEntrySchema);