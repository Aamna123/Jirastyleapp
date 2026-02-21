import { useState, useEffect } from "react";
import { useTasks } from "../../context/TaskContext";
import { PRIORITIES, STATUSES } from "../../constants/Config";

export default function AddTaskModal({ onClose }) {
  const { addTask, updateTask, editingTask, defaultStatus, closeModal } =
    useTasks();

  const isEditMode = Boolean(editingTask);

  const getInitialState = () => ({
    title: "",
    description: "",
    status: defaultStatus || "backlog",
    priority: "medium",
    dueDate: "",
    tags: "",
  });

  const [form, setForm] = useState(getInitialState);

  // 🔥 Properly sync form every time editingTask changes
  useEffect(() => {
    if (editingTask) {
      setForm({
        ...editingTask,
        tags: editingTask.tags?.join(", ") || "",
      });
    } else {
      setForm(getInitialState());
    }
  }, [editingTask, defaultStatus]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const payload = {
      ...form,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    if (isEditMode) {
      updateTask(payload);
    } else {
      addTask({
        ...payload,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      });
    }

    closeModal(); // always reset correctly
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-[500px] rounded-xl p-6 shadow-xl">
        <h2 className="text-lg font-semibold mb-4">
          {isEditMode ? "Edit Task" : "Add Task"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            value={form.title}
            placeholder="Title"
            required
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <textarea
            value={form.description}
            placeholder="Description"
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full border rounded-md px-3 py-2 text-sm"
          >
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>

          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            className="w-full border rounded-md px-3 py-2 text-sm"
          >
            {Object.entries(PRIORITIES).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <input
            value={form.tags}
            placeholder="Tags (comma separated)"
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            className="w-full border rounded-md px-3 py-2 text-sm"
          />

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 border rounded-md text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm"
            >
              {isEditMode ? "Update Task" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
