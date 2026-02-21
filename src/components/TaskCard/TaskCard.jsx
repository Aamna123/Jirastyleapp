import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { PRIORITIES } from "../../constants/Config";
import { useTasks } from "../../context/TaskContext";

export default function TaskCard({ task }) {
  const { deleteTask, setEditingTask } = useTasks();

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  const priority = PRIORITIES[task.priority];

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-grab relative"
    >
      <div className="absolute top-2 right-2 flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setEditingTask(task);
          }}
          className="text-gray-400 hover:text-blue-500 text-xs"
        >
          Edit
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(task.id);
          }}
          className="text-gray-400 hover:text-red-500 text-xs"
        >
          ✕
        </button>
      </div>

      <h3 className="font-medium text-sm mb-1">{task.title}</h3>

      {task.description && (
        <p className="text-xs text-gray-500 mb-3">{task.description}</p>
      )}

      <div className="flex items-center justify-between text-xs">
        <span className={`px-2 py-1 border rounded-md ${priority.classes}`}>
          {priority.label}
        </span>
      </div>
    </div>
  );
}
