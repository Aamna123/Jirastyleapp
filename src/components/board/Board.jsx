import { DndContext, closestCorners } from "@dnd-kit/core";
import { useTasks } from "../../context/TaskContext";
import { STATUSES } from "../../constants/Config";
import Column from "../Column/Column";

export default function Board() {
  const { tasksByStatus, updateTask } = useTasks();

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    updateTask((prevTask) => {
      if (prevTask.id === taskId) {
        return { ...prevTask, status: newStatus };
      }
      return prevTask;
    });
  };

  return (
    <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-4 gap-6">
        {STATUSES.map((status) => (
          <Column
            key={status.id}
            status={status}
            tasks={tasksByStatus[status.id] || []}
          />
        ))}
      </div>
    </DndContext>
  );
}
