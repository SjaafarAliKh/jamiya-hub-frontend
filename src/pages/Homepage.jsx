import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";

function Homepage() {
  const { user } = useAuth();

  return (
    <main className="homepage-container">
      <section className="hero-section">
        <h1>Welcome to JamiyaHub</h1>
        <p>
          Manage your Rotating Savings Groups (Jamiya) digitally. 
          Create groups, track contributions, and organize payouts effortlessly.
        </p>
        
        <div className="hero-actions">
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/sign-up" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/sign-in" className="btn btn-secondary">
                Sign In
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="features-section">
        <h2>Why JamiyaHub?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Organize Jamiyas</h3>
            <p>Create and manage your savings groups with ease.</p>
          </div>
          <div className="feature-card">
            <h3>Track Payments</h3>
            <p>Keep track of who paid, who confirmed, and who's next.</p>
          </div>
          <div className="feature-card">
            <h3>Automated Cycles</h3>
            <p>The system automatically generates cycles based on members.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Homepage;