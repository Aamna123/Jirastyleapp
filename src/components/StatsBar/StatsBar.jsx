import { useTasks } from "../../context/TaskContext";

const StatCard = ({ label, value }) => (
  <div className="bg-white border border-gray-200 rounded-xl px-6 py-5 shadow-sm">
    <div className="text-sm text-gray-500">{label}</div>
    <div className="text-2xl font-semibold mt-1">{value}</div>
  </div>
);

export default function StatsBar() {
  const { stats } = useTasks();

  return (
    <div className="grid grid-cols-4 gap-6">
      <StatCard label="Total Tasks" value={stats.total} />
      <StatCard label="Completed" value={stats.completed} />
      <StatCard label="In Progress" value={stats.inProgress} />
      <StatCard label="Overdue" value={stats.overdue} />
    </div>
  );
}
