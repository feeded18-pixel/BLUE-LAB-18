const express = require("express");
const router = express.Router();

const User = require("../models/user.model");
const Task = require("../models/task.model");

// CREATE USER + TASK
router.post("/create", async (req, res) => {
  try {
    const { name, email, title, description } = req.body;

    const user = new User({ name, email });
    await user.save();

    const task = new Task({
      title,
      description,
      userId: user._id
    });

    await task.save();

    res.json({ message: "Created successfully", user, task });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET ALL TASKS + POPULATE USER
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().populate("userId");
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;