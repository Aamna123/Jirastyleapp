import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";
import { STATUSES } from "../constants/Config";

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const [editingTask, setEditingTask] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState("backlog");

  const openCreateModal = useCallback((status) => {
    setDefaultStatus(status);
    setIsCreating(true);
  }, []);

  const closeModal = useCallback(() => {
    setEditingTask(null);
    setIsCreating(false);
  }, []);

  const addTask = useCallback((task) => {
    setTasks((prev) => [...prev, task]);
  }, []);

  const updateTask = useCallback((updater) => {
    setTasks((prev) =>
      prev.map((task) =>
        typeof updater === "function"
          ? updater(task)
          : task.id === updater.id
            ? updater
            : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return tasks;
    const lower = search.toLowerCase();

    return tasks.filter(
      (t) =>
        t.title.toLowerCase().includes(lower) ||
        t.description?.toLowerCase().includes(lower) ||
        t.tags?.some((tag) => tag.toLowerCase().includes(lower)),
    );
  }, [tasks, search]);

  const tasksByStatus = useMemo(() => {
    return STATUSES.reduce((acc, status) => {
      acc[status.id] = filteredTasks.filter((t) => t.status === status.id);
      return acc;
    }, {});
  }, [filteredTasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const overdue = tasks.filter(
      (t) =>
        t.status !== "done" && t.dueDate && new Date(t.dueDate) < new Date(),
    ).length;

    return { total, completed, inProgress, overdue };
  }, [tasks]);

  const value = useMemo(
    () => ({
      tasksByStatus,
      stats,
      addTask,
      updateTask,
      deleteTask,
      search,
      setSearch,
      editingTask,
      setEditingTask,
      isCreating,
      defaultStatus,
      openCreateModal,
      closeModal,
    }),
    [tasksByStatus, stats, search, editingTask, isCreating, defaultStatus],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export const useTasks = () => useContext(TaskContext);
