import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
// import authRoutes from "./routes/auth.route.js";
dotenv.config();
import cors from "cors";
import router from "./routes/chat.routes.js";
const port = process.env.PORT;

const app = express()
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
app.use(express.json());
app.use(cookieParser());
// app.use("/auth",proxy(process.env.AUTH_SERVICE))
// app.get("/api/me",protect,getCurrentUser)

app.use("/", router);
app.get('/', (req, res) => {
  res.json({ message: 'Hello from chat' })
})

app.listen(port, () => {
  console.log(`chat is running on port ${port}`);
  connectDB();
})