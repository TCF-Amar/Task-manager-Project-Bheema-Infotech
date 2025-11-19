import { useState } from "react";
import { useCategoryStore } from "../store/categoryStore";
import { useTaskStore } from "../store/taskStore";
import { createTask, updateTask } from "../api/tasks";

export default function TaskForm({ close, editingTask }) {
  const { categories } = useCategoryStore();
  const { addTask, updateTask: updateState } = useTaskStore();

  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(editingTask?.description || "");
  const [category, setCategory] = useState(editingTask?.category?._id || "");
  const [priority, setPriority] = useState(editingTask?.priority || "medium");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = { title, description, category, priority };

    if (!editingTask) {
      const res = await createTask(data);
      addTask(res.task);
    } else {
      const res = await updateTask(editingTask._id, data);
      updateState(res.task);
    }

    close();
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">
          {editingTask ? "Edit Task" : "Add Task"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Task title"
            className="border w-full px-3 py-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="border w-full px-3 py-2 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="border w-full px-3 py-2 rounded"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            className="border w-full px-3 py-2 rounded"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button className="bg-blue-500 text-white w-full py-2 rounded">
            {editingTask ? "Update" : "Add Task"}
          </button>
        </form>

        <button className="mt-3 text-red-500 w-full" onClick={close}>
          Cancel
        </button>
      </div>
    </div>
  );
}
