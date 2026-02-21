import { useTasks } from "../../context/TaskContext";
import { useCallback } from "react";

export default function Navbar() {
  const { search, setSearch } = useTasks();

  const handleChange = useCallback(
    (e) => setSearch(e.target.value),
    [setSearch],
  );

  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-semibold tracking-tight">TaskFlow</h1>

        <select className="text-sm border border-gray-200 rounded-md px-3 py-1.5 bg-gray-50">
          <option>Engineering Team</option>
        </select>
      </div>

      <div className="flex items-center gap-4">
        <input
          value={search}
          onChange={handleChange}
          placeholder="Search tasks..."
          className="w-64 text-sm border border-gray-200 rounded-md px-3 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm font-medium">
          SC
        </div>
      </div>
    </header>
  );
}
