
function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <h2>CodeReview</h2>

      <div className="nav-user">
        <span>{user.name}</span>
        <button onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
