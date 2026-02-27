import { useState } from "react";
import { useStore } from "../store";

export default function AssignmentForm() {
  const { tasks, members, assignTask, loading } = useStore();
  const [taskId, setTaskId] = useState("");
  const [memberId, setMemberId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskId && memberId) {
      assignTask(taskId, memberId);
      setTaskId("");
      setMemberId("");
    }
  };

  return (
    <form className="assignment-form" onSubmit={handleSubmit}>
      <label>Task</label>
      <select value={taskId} onChange={(e) => setTaskId(e.target.value)}>
        <option value="">Select Task</option>
        {tasks.map(t => (
          <option key={t.id} value={t.id}>{t.title}</option>
        ))}
      </select>

      <label>Assign To</label>
      <select value={memberId} onChange={(e) => setMemberId(e.target.value)}>
        <option value="">Select Member</option>
        {members.map(m => (
          <option key={m.id} value={m.id}>{m.name}</option>
        ))}
      </select>

      <button className="primary" disabled={loading}>
        {loading ? "Assigning..." : "Assign"}
      </button>
    </form>
  );
}