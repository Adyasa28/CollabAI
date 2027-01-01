const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

router.post("/:workspaceId", protect, createTask);

router.get("/single/:taskId", protect, getTaskById);

router.get("/:workspaceId", protect, getTasks);

router.put("/:taskId", protect, updateTask);

router.delete("/:taskId", protect, deleteTask);

module.exports = router;