
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskSummary
} = require("../controllers/taskController");

// All routes require authentication
router.use(protect);

// Create task
router.post("/", createTask);

// Get task summary
router.get("/summary", getTaskSummary);

// Get all tasks with pagination, search and filters
router.get("/", getTasks);

// Get single task
router.get("/:id", getTaskById);

// Update task
router.put("/:id", updateTask);

// Delete task
router.delete("/:id", deleteTask);

module.exports = router;
