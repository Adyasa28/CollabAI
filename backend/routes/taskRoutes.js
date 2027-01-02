const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  assignTask,
  getMyTasks
} = require("../controllers/taskController");

router.post("/:workspaceId", protect, createTask);

router.get("/my-tasks", protect, getMyTasks);

router.get("/single/:taskId", protect, getTaskById);

router.get("/:workspaceId", protect, getTasks);

router.put("/:taskId", protect, updateTask);

router.delete("/:taskId", protect, deleteTask);

router.patch("/:taskId/assign", protect, assignTask);

module.exports = router;