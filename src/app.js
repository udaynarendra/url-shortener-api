import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import authRouter from "./routes/auth.routes.js";
import urlRouter from "./routes/url.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

// Trust Render's reverse proxy so secure cookies work properly
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

// Support comma-separated CLIENT_URL env var + your AI Studio dev/shared origins
const normalizeOrigin = (url) => url.trim().replace(/\/+$/, "");

const allowedOrigins = [
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(",") : []),
  "https://ais-dev-tnabmkkqrkkctkvn6lacmc-640878180215.asia-southeast1.run.app",
  "https://ais-pre-tnabmkkqrkkctkvn6lacmc-640878180215.asia-southeast1.run.app",
]
  .map(normalizeOrigin)
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser requests (curl, health checks, direct short-link redirects)
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(normalizeOrigin(origin))) {
      return callback(null, true);
    }

    return callback(null, false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "URL Shortener API is running",
  });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1", urlRouter);

app.use(errorHandler);

export default app;