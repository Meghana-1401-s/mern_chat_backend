const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");
const http = require("http");
const socketio = require("socket.io");

const userRouter = require("./routes/userRoutes");
const groupRouter = require("./routes/groupRoutes");
const messageRouter = require("./routes/messageRoutes");
const socketIo = require("./socket");

dotenv.config();

const app = express(); // ✅ Declare FIRST
const server = http.createServer(app);

// ✅ Proper CORS for Vercel + Localhost
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://mernchatfrontendcode.vercel.app"
    ],
    credentials: true,
  })
);

app.use(express.json());

// ✅ Socket CORS (IMPORTANT)
const io = socketio(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://mernchatfrontendcode.vercel.app"
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// Connect DB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log("Mongodb connected failed", err));

// Initialize socket
socketIo(io);

/* 👇 ADD THIS HERE */
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Routes
app.use("/api/users", userRouter);
app.use("/api/groups", groupRouter);
app.use("/api/messages", messageRouter);

// Start server
const PORT = process.env.PORT || 5001;
server.listen(PORT, () => {
  console.log(`Server is up and running on port ${PORT}`);
});