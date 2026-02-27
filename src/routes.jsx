import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import TasksPage from "./pages/TasksPage";
import TeamsPage from "./pages/TeamsPage";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" end>Tasks</NavLink>
        <NavLink to="/teams">Teams</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<TasksPage />} />
        <Route path="/teams" element={<TeamsPage />} />
      </Routes>
    </BrowserRouter>
  );
}