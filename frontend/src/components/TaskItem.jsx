import { updateTask, deleteTaskApi } from "../api/tasks";
import { useTaskStore } from "../store/taskStore";
import { useState } from "react";
import TaskForm from "./TaskForm";

export default function TaskItem({ task }) {
  const { deleteTask, updateTask: updateTaskState } = useTaskStore();
  const [open, setOpen] = useState(false);

  const handleToggle = async () => {
    const updated = await updateTask(task._id, {
      completed: !task.completed,
    });
    updateTaskState(updated.task);
  };

  const handleDelete = async () => {
    await deleteTaskApi(task._id);
    deleteTask(task._id);
  };

  return (
    <div className="p-4 bg-white shadow rounded flex items-center justify-between">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="h-5 w-5"
        />
        <div>
          <h3
            className={`font-semibold ${
              task.completed ? "line-through text-gray-500" : ""
            }`}
          >
            {task.title}
          </h3>
          <p className="text-sm text-gray-600">{task.category?.name}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={() => setOpen(true)} className="text-blue-500">
          Edit
        </button>

        <button onClick={handleDelete} className="text-red-500">
          Delete
        </button>
      </div>

      {/* Edit Modal */}
      {open && <TaskForm close={() => setOpen(false)} editingTask={task} />}
    </div>
  );
}
