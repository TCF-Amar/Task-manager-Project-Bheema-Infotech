import { useState } from "react";
import CategorySidebar from "./components/CategorySidebar";
import TaskList from "./components/TaskList";
import TaskFilters from "./components/TaskFilters";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [openForm, setOpenForm] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* ----------------------------
          LEFT SIDEBAR — CATEGORIES
      ----------------------------- */}
      <CategorySidebar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* ----------------------------
          RIGHT CONTENT — TASKS AREA
      ----------------------------- */}
      <div className="flex-1 p-6 overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Task Manager</h1>

          {/* Add Task Button */}
          <button
            onClick={() => setOpenForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded shadow"
          >
            + Add Task
          </button>
        </div>

        {/* ----------------------------
            Task Filters (Search + Status)
        ----------------------------- */}
        <TaskFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
        />

        {/* ----------------------------
            Task List (Dynamic)
        ----------------------------- */}
        <TaskList
          selectedCategory={selectedCategory}
          search={search}
          status={status}
        />
      </div>

      {/* ----------------------------
          Add/Edit Task Form Modal
      ----------------------------- */}
      {openForm && <TaskForm close={() => setOpenForm(false)} />}
    </div>
  );
}
