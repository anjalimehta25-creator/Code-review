
import { NavLink } from "react-router-dom";
function Sidebar() {
  const menuItems = [
    { path: "/", icon: "🏠", label: "Dashboard", end: true },
    { path: "/explore", icon: "💻", label: "Explore Codes" },
    { path: "/submit", icon: "➕", label: "Submit Code" },
    { path: "/my-submissions", icon: "📁", label: "My Submissions" },
    { path: "/my-reviews", icon: "⭐", label: "My Reviews" }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-heading">
        <span className="menu-icon">☰</span>
        <h3>MENU</h3>
      </div>

      <div className="sidebar-links">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
            <span className="sidebar-arrow">›</span>
          </NavLink>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-bottom-icon">💡</div>
        <p>Keep Learning!</p>
        <small>Improve your coding skills every day.</small>
      </div>
    </aside>
  );
}

export default Sidebar;
