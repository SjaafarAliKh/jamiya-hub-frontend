
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();

  return (
    <main className="dashboard-container">
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">YOUR PERSONAL SPACE</p>

          <h1>
            Welcome back, {user?.username || 'Member'}!
          </h1>

          <p>
            Manage your Jamiyas, stay updated, and keep track of your
            memberships in one place.
          </p>
        </div>

        <div className="welcome-icon">JH</div>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>What would you like to do today?</p>
          </div>
        </div>

        <div className="dashboard-actions">
          <Link to="/jamiyas" className="dashboard-action-card">
            <div className="action-icon">⌕</div>
            <h3>Explore Jamiyas</h3>
            <p>Discover and browse available Jamiyas.</p>
            <span>Explore Now →</span>
          </Link>

          <Link to="/my-jamiyas" className="dashboard-action-card">
            <div className="action-icon">▣</div>
            <h3>My Jamiyas</h3>
            <p>View and manage your Jamiya memberships.</p>
            <span>View Memberships →</span>
          </Link>

          <Link to="/jamiyas/create" className="dashboard-action-card">
            <div className="action-icon">＋</div>
            <h3>Create a Jamiya</h3>
            <p>Start a new Jamiya and invite members.</p>
            <span>Get Started →</span>
          </Link>
        </div>
      </section>

      <section className="dashboard-info">
        <div>
          <h2>Welcome to Jamiya Hub</h2>
          <p>
            Your platform for organizing Jamiyas, managing memberships,
            and staying connected with your community.
          </p>
        </div>
        <Link to="/jamiyas" className="dashboard-browse-button">
          Browse Jamiyas
        </Link>
      </section>
    </main>
  );
}

export default Dashboard;
