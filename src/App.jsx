import Navbar from "./components/navbar/Navbar";
import StatsBar from "./components/StatsBar/StatsBar";
import Board from "./components/board/Board";
import AddTaskModal from "./components/AddTaskModal/AddTaskModal";
import { TaskProvider, useTasks } from "./context/TaskContext";

function AppContent() {
  const { editingTask, isCreating, closeModal } = useTasks();

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="px-8 py-6 space-y-6">
          <StatsBar />
          <Board />
        </div>
      </div>

      {(editingTask || isCreating) && <AddTaskModal onClose={closeModal} />}
    </>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}
