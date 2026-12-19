
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>MENU</h3>

      <NavLink to="/">🏠 Dashboard</NavLink>
      <NavLink to="/explore">💻 Explore Codes</NavLink>
      <NavLink to="/submit">➕ Submit Code</NavLink>
      <NavLink to="/my-submissions">📁 My Submissions</NavLink>
      <NavLink to="/my-reviews">⭐ My Reviews</NavLink>
    </aside>
  );
}

export default Sidebar;
