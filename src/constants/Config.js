export const STATUSES = [
  { id: "backlog", label: "Backlog" },
  { id: "in-progress", label: "In Progress" },
  { id: "review", label: "Review" },
  { id: "done", label: "Done" },
];

export const PRIORITIES = {
  low: {
    label: "Low",
    classes: "bg-green-100 text-green-700 border-green-200",
  },
  medium: {
    label: "Medium",
    classes: "bg-amber-100 text-amber-700 border-amber-200",
  },
  high: {
    label: "High",
    classes: "bg-red-100 text-red-700 border-red-200",
  },
};
