import { useStore } from "../store";

export default function StatsPanel() {
  const getStats = useStore((state) => state.getStats);
  const stats = getStats();

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-number">{stats.total}</div>
        <div className="stat-label">Total Tasks</div>
      </div>

      <div className="stat-card">
        <div className="stat-number">{stats.assigned}</div>
        <div className="stat-label">Assigned</div>
      </div>

      <div className="stat-card">
        <div className="stat-number">{stats.pending}</div>
        <div className="stat-label">Pending</div>
      </div>
    </div>
  );
}