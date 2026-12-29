import express from "express";
import authRouter from "./routes/auth.routes.js";
import errorHandler from "./middlewares/error.middleware.js"
import urlRouter from "./routes/url.routes.js";
import cookieParser from "cookie-parser";
import cors from 'cors';
import helmet from 'helmet';
const app = express();
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);
app.use(express.json());
app.use(cookieParser())
app.use('/api/v1/auth',authRouter);
app.use('/api/v1',urlRouter);
app.use(errorHandler)
export default app;