
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">C</div>
        <h2>CodeReview</h2>
      </div>

      <div className="nav-user">
        <div className="user-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>

        <div className="user-info">
          <span className="user-name">{user?.name}</span>
          <small>Developer</small>
        </div>

        <button className="logout-btn" onClick={onLogout}>
          Logout <span>↗</span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
