const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

const MAX_TITLE_LENGTH = 100;
const MAX_DESCRIPTION_LENGTH = 1000;

function validateTaskBody(body, allowedFields, requireTitle = false) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return { error: "Request body must be an object" };
    }

    const unsupportedFields = Object.keys(body).filter(
        (field) => !allowedFields.includes(field)
    );
    if (unsupportedFields.length > 0) {
        return { error: `Unsupported field: ${unsupportedFields[0]}` };
    }

    const data = {};
    if (Object.prototype.hasOwnProperty.call(body, "title")) {
        if (typeof body.title !== "string") {
            return { error: "Task title must be a string" };
        }

        data.title = body.title.trim();
        if (!data.title) {
            return { error: "Task title is required" };
        }
        if (data.title.length > MAX_TITLE_LENGTH) {
            return { error: `Task title must be ${MAX_TITLE_LENGTH} characters or fewer` };
        }
    } else if (requireTitle) {
        return { error: "Task title is required" };
    }

    if (Object.prototype.hasOwnProperty.call(body, "description")) {
        if (typeof body.description !== "string") {
            return { error: "Task description must be a string" };
        }
        if (body.description.length > MAX_DESCRIPTION_LENGTH) {
            return {
                error: `Task description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer`
            };
        }
        data.description = body.description;
    }

    if (Object.prototype.hasOwnProperty.call(body, "completed")) {
        if (typeof body.completed !== "boolean") {
            return { error: "Task completed must be a boolean" };
        }
        data.completed = body.completed;
    }

    if (Object.keys(data).length === 0) {
        return { error: "At least one task field must be provided" };
    }

    return { data };
}

function isValidObjectId(id) {
    return /^[a-f\d]{24}$/i.test(id);
}

function handleRouteError(res, error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({ message: "Invalid task data" });
    }

    console.error("Task API error:", error);
    return res.status(500).json({ message: "Internal server error" });
}

// 1. CREATE TASK
router.post("/", async (req, res) => {
    try {
        const { data, error } = validateTaskBody(
            req.body,
            ["title", "description"],
            true
        );
        if (error) {
            return res.status(400).json({ message: error });
        }

        const newTask = new Task(data);

        const savedTask = await newTask.save();

        res.status(201).json(savedTask);

    } catch (error) {
        return handleRouteError(res, error);
    }
});


// 2. GET ALL TASKS
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.status(200).json(tasks);

    } catch (error) {
        return handleRouteError(res, error);
    }
});

// 3. UPDATE TASK
router.put("/:id", async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const { data, error } = validateTaskBody(
            req.body,
            ["title", "description", "completed"]
        );
        if (error) {
            return res.status(400).json({ message: error });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            data,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(updatedTask);

    } catch (error) {
        return handleRouteError(res, error);
    }
});


// 4. DELETE TASK
router.delete("/:id", async (req, res) => {
    try {
        if (!isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid task ID" });
        }

        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        if (!deletedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        return handleRouteError(res, error);
    }
});

module.exports = router;