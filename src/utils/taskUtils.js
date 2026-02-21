export const computeStats = (tasks) => {
  const now = new Date();

  return {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "done").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    overdue: tasks.filter(
      (t) => new Date(t.dueDate) < now && t.status !== "done",
    ).length,
  };
};

export const filterTasks = (tasks, search, priority) => {
  return tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.description.toLowerCase().includes(search.toLowerCase());

    const matchesPriority = priority === "all" || task.priority === priority;

    return matchesSearch && matchesPriority;
  });
};
