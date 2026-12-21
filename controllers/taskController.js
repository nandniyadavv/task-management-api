
const Task = require("../models/Task");
const mongoose = require("mongoose");

// VALIDATE TASK ID
const isValidTaskId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
};

// GET USER ID
const getUserId = (req) => {
    return req.user.id || req.user;
};


// CREATE TASK
const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate,
            user: getUserId(req)
        });

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task
        });

    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// GET ALL TASKS WITH PAGINATION, SEARCH AND FILTERS
const getTasks = async (req, res) => {
    try {
        const page = Math.max(parseInt(req.query.page) || 1, 1);

        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 10, 1),
            100
        );

        const skip = (page - 1) * limit;

        const { search, status, priority } = req.query;

        const filter = {
            user: getUserId(req)
        };

        // Search by task title
        if (search) {
            filter.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Filter by status
        if (status) {
            filter.status = status;
        }

        // Filter by priority
        if (priority) {
            filter.priority = priority;
        }

        const totalTasks = await Task.countDocuments(filter);

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        res.status(200).json({
            success: true,
            totalTasks,
            currentPage: page,
            totalPages: Math.ceil(totalTasks / limit),
            count: tasks.length,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// GET SINGLE TASK
const getTaskById = async (req, res) => {
    try {
        if (!isValidTaskId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            user: getUserId(req)
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};



// UPDATE TASK
const updateTask = async (req, res) => {
    try {
        if (!isValidTaskId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        // Allow only task fields to be updated
        const allowedFields = [
            "title",
            "description",
            "status",
            "priority",
            "dueDate"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid task fields provided for update"
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: getUserId(req)
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};



// DELETE TASK
const deleteTask = async (req, res) => {
    try {
        if (!isValidTaskId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: getUserId(req)
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// GET TASK COUNTS BY STATUS
const getTaskSummary = async (req, res) => {
    try {
        const summary = await Task.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(getUserId(req))
                }
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const counts = {
            Pending: 0,
            "In Progress": 0,
            Completed: 0
        };

        summary.forEach(item => {
            counts[item._id] = item.count;
        });

        res.status(200).json({
            success: true,
            summary: counts,
            totalTasks: Object.values(counts).reduce(
                (total, count) => total + count,
                0
            )
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


// EXPORT CONTROLLERS
module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskSummary
};
