import  todoModel from "../models/todo.models.js";

// Get all tasks from the database
const getTask = async (req, res) => {
  try {
    const task = await todoModel.find().sort({ createdAt: -1, name: 1 });
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new task
const createTask = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: 'Please provide a title' });
    }
    const task = await todoModel.create({
      title: req.body.title,
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    const task = await todoModel.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    const updatedTask = await todoModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const task = await todoModel.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    await task.deleteOne();
    res.status(200).json({ id: req.params.id, message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {  getTask, createTask, updateTask, deleteTask };
