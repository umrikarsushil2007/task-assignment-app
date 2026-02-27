import TaskList from "../components/TaskList";
import AssignmentForm from "../components/AssignmentForm";
import StatsPanel from "../components/StatsPanel";
import AddTaskForm from "../components/AddTaskForm";

export default function TasksPage() {
  return (
    <div>
      <h2 className="section-title">Tasks</h2>
      <AddTaskForm />
      <StatsPanel />
      <TaskList />
      <AssignmentForm />
    </div>
    
  );
}
