import "./Sidebar.css";
import { NavLink } from "react-router-dom";
function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">
        UniMate<span>.</span>
      </h2>

      <p className="menu-label">MENU</p>

      <nav className="sidebar-nav">
        <NavLink className="nav-link " to="/dashboard">
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink className="nav-link" to="/courses">
          <span>📚</span> My Courses
        </NavLink>

        <NavLink className="nav-link" to="/tasks">
          <span>✓</span> Tasks
        </NavLink>

        <NavLink className="nav-link" to="/calendar">
          <span>▣</span> Calendar
        </NavLink>

        <NavLink className="nav-link" to="/analytics">
          <span>▤</span> Analytics
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="student-avatar">MG</div>

        <div>
          <h4>Student Name</h4>
          <p>Computer Science</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;