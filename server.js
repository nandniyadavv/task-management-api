
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const userRoutes = require("./routes/userRoutes");

const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task Management API is running!",
        timestamp: new Date()
    });
});

// Authentication Routes
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

// Task Routes
app.use("/api/tasks", taskRoutes);

// 404 and Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Connect Database
connectDB();

// Server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
