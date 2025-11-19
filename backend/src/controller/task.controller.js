import Task from "../models/task.model.js";


export const addTask = async (req, res) => {
  try {
    const { title, description, category, dueDate, priority } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTask = await Task.create({
      title,
      description,
      category,
      dueDate,
      priority,
    });

    return res.status(201).json({
      message: "Task created successfully",
      task: newTask,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const getTasks = async (req, res) => {
  try {
    const { category, completed, search } = req.query;
    const filter = {};

    if (category) filter.category = category;

    if (completed !== undefined) {
      filter.completed = completed === "true";
    }

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const tasks = await Task.find(filter)
      .populate("category")
      .sort({ createdAt: -1 });

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("category");

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json(task);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const updateTask = async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("category");

    if (!updated) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task updated successfully",
      task: updated,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const deleteTask = async (req, res) => {
  try {
    console.log(req.params.id)
    const deleted = await Task.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const toggleTaskComplete = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.completed = !task.completed;
    await task.save();

    return res.status(200).json({
      message: "Task status updated",
      task,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
