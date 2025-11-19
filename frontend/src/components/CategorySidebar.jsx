import { useEffect, useState } from "react";
import { useCategoryStore } from "../store/categoryStore.js";
import { getCategories, createCategory } from "../api/categories.js";

export default function CategorySidebar({ selectedCategory, setSelectedCategory }) {
  const { categories, setCategories, addCategory } = useCategoryStore();
  const [newCat, setNewCat] = useState("");

  // Load categories on first render
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const data = await getCategories();
    console.log(data);
    setCategories(data.data);
  };

  // Add new category
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCat.trim()) return;

    const res = await createCategory({ name: newCat });
    console.log(res)
    if (res.data?.category) {
      addCategory(res.data.category);
      loadCategories();
    }
    setNewCat("");
  };

  return (
    <aside className="w-64 h-screen border-r bg-white p-4 flex flex-col">
      {/* Title */}
      <h2 className="text-xl font-bold mb-4">Categories</h2>

      {/* All Tasks Button */}
      <button
        onClick={() => setSelectedCategory(null)}
        className={`w-full text-left px-3 py-2 rounded mb-1 
          ${selectedCategory === null ? "bg-gray-200 font-semibold" : "hover:bg-gray-100"}`}
      >
        All Tasks
      </button>

      {/* Category List */}
      <div className="flex-1 overflow-y-auto">
        {categories.length === 0 ? (
          <p className="text-gray-500 text-sm mt-2">No categories yet.</p>
        ) : (
          categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat._id)}
              className={`w-full text-left px-3 py-2 rounded mb-1 flex items-center gap-2
                ${selectedCategory === cat._id ? "bg-gray-200 font-semibold" : "hover:bg-gray-100"}`}
            >
              {/* Optional color dot */}
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cat.color || "#555" }}
              ></span>

              {cat.name}
            </button>
          ))
        )}
      </div>

      {/* Add Category Form */}
      <form onSubmit={handleAddCategory} className="mt-3">
        <input
          type="text"
          placeholder="New category"
          className="border w-full px-3 py-2 rounded mb-2"
          value={newCat}
          onChange={(e) => setNewCat(e.target.value)}
        />
      </form>
    </aside>
  );
}
