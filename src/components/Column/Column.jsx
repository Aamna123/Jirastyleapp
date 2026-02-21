import { useDroppable } from "@dnd-kit/core";
import TaskCard from "../TaskCard/TaskCard";
import { useTasks } from "../../context/TaskContext";

export default function Column({ status, tasks }) {
  const { setNodeRef } = useDroppable({
    id: status.id,
  });

  const { openCreateModal } = useTasks();

  return (
    <div
      ref={setNodeRef}
      className="bg-gray-100 rounded-xl p-4 flex flex-col min-h-[70vh]"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-medium text-gray-700">
          {status.label} ({tasks.length})
        </h2>

        <button
          onClick={() => openCreateModal(status.id)}
          className="text-gray-500 hover:text-gray-700 text-lg"
        >
          +
        </button>
      </div>

      <div className="space-y-4 flex-1">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        {tasks.length === 0 && (
          <div className="text-sm text-gray-400 text-center py-6">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}
