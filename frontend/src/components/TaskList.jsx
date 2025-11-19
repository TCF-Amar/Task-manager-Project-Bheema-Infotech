import { useEffect } from "react";
import { useTaskStore } from "../store/taskStore";
import { getTasks } from "../api/tasks";
import TaskItem from "./TaskItem";

export default function TaskList({ selectedCategory, search, status }) {
  const { tasks, setTasks } = useTaskStore();

  useEffect(() => {
    loadTasks();
  }, [selectedCategory, search, status]);

  const loadTasks = async () => {
    let query = "?";

    if (selectedCategory) query += `category=${selectedCategory}&`;
    if (status !== "all") query += `completed=${status === "completed"}&`;
    if (search.trim()) query += `search=${search}&`;

    const data = await getTasks(query);
    setTasks(data);
  };

  return (
    <div className="mt-4 space-y-3">
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks found.</p>
      ) : (
        tasks.map((task) => <TaskItem key={task._id} task={task} />)
      )}
    </div>
  );
}
