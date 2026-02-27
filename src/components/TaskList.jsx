import { useStore } from "../store";
import TaskCard from "./TaskCard";

export default function TaskList() {
  const tasks = useStore((state) => state.tasks);

  return (
    <div className="grid grid-2">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}