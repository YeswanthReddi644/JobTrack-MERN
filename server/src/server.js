import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import { errorHandler, notFound } from "./middleware/error.js";

// ------------------------------------------------------------------
// JWT_SECRET validation (run BEFORE any network or database connection)
// ------------------------------------------------------------------
const jwtSecret = process.env.JWT_SECRET ? process.env.JWT_SECRET.trim() : "";

if (!jwtSecret) {
  console.error("FATAL: JWT_SECRET is missing or empty. Set JWT_SECRET (at least 32 characters) in your .env file. Do NOT use the placeholder value 'replace_with_a_long_random_secret'. Then restart the server.");
  process.exit(1);
}

if (jwtSecret === "replace_with_a_long_random_secret") {
  console.error("FATAL: JWT_SECRET still contains the example placeholder value 'replace_with_a_long_random_secret'. Replace it with a real random secret of at least 32 characters. See README.md for the correct .env contents.");
  process.exit(1);
}

if (jwtSecret.length < 32) {
  console.error("FATAL: JWT_SECRET must be at least 32 characters long (current length: " + jwtSecret.length + "). Generate one (e.g. `openssl rand -hex 32`) and set JWT_SECRET in your .env file.");
  process.exit(1);
}

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "JobTrack API" }));
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`JobTrack API running on port ${PORT}`)))
  .catch(err => { console.error("Failed to start server:", err.message); process.exit(1); });
