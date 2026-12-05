import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/sign-in");
  }

  if (loading) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">JamiyaHub</Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/jamiyas">All Jamiyas</Link>

        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/my-jamiyas">My Jamiyas</Link>
            <Link to="/memberships">Memberships</Link>

            <span className="navbar-user">
              {user?.fullName || user?.username}
            </span>

            <button onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/sign-in">Sign In</Link>
            <Link to="/sign-up">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
