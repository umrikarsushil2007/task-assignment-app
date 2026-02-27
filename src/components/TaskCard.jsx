import { memo } from "react";

const TaskCard = memo(({ task }) => {
  return (
    <div className="card">
      <div className="task-title">{task.title}</div>
      <div className="task-description">{task.description}</div>
      <div className="task-meta">
        Assigned to: {task.assignee || "Unassigned"}
      </div>
      <span className={`status status-${task.status}`}>
        {task.status}
      </span>
    </div>
  );
});

export default TaskCard;