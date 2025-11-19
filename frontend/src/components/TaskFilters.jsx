export default function TaskFilters({ search, setSearch, status, setStatus }) {
  return (
    <div className="flex items-center gap-4">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search tasks..."
        className="border px-3 py-2 rounded w-64"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Completed Filter */}
      <select
        className="border px-3 py-2 rounded"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="all">All</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>
    </div>
  );
}
