const Task = require("../models/Task");
const Workspace = require("../models/Workspace");

// Create Task
const createTask = async (req, res) => {
  try {
    const { workspaceId } = req.params;
    const {
      title,
      description,
      priority,
      assignedTo,
      dueDate
    } = req.body;

    const workspace = await Workspace.findOne({
      _id: workspaceId,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found"
      });
    }

    const task = await Task.create({
      title,
      description,
      priority,
      assignedTo,
      dueDate,
      workspace: workspaceId,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Task created successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get All Tasks
const getTasks = async (req, res) => {
  try {
    const { workspaceId } = req.params;

    const workspace = await Workspace.findOne({
      _id: workspaceId,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(404).json({
        message: "Workspace not found"
      });
    }

    const tasks = await Task.find({
      workspace: workspaceId
    });

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// Get Single Task
const getTaskById = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: task.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    res.status(200).json(task);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: task.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const { title, description, status, priority, assignedTo, dueDate } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { title, description, status, priority, assignedTo, dueDate },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Task updated successfully",
      task: updatedTask
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: task.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    await Task.findByIdAndDelete(taskId);

    res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const assignTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const workspace = await Workspace.findOne({
      _id: task.workspace,
      owner: req.user.id
    });

    if (!workspace) {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const isMember = workspace.members.some(
      (member) => member.user.toString() === userId
    );

    if (!isMember) {
      return res.status(400).json({
        message: "User is not a workspace member"
      });
    }

    task.assignedTo = userId;

    await task.save();

    res.status(200).json({
      message: "Task assigned successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      assignedTo: req.user.id
    });

    res.status(200).json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  assignTask,
  getMyTasks
};