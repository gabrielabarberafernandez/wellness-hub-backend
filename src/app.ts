import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import moodsRoutes from "./routes/moods.routes";
import protectedRoutes from "./routes/protected.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/moods", moodsRoutes);
app.use("/api", protectedRoutes);

export default app;