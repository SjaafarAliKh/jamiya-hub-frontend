
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getJamiyaCycles } from "../services/cycleService";

function Cycles() {
  const { jamiyaId } = useParams();

  const [cycles, setCycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCycles() {
      try {
        const response = await getJamiyaCycles(jamiyaId);
        setCycles(response);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load cycles."
        );
      } finally {
        setLoading(false);
      }
    }

    loadCycles();
  }, [jamiyaId]);

  if (loading) {
    return <p>Loading cycles...</p>;
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>
        <Link to={`/jamiyas/${jamiyaId}`}>
          Back to Jamiya
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>Jamiya Cycles</h1>

      {cycles.length === 0 ? (
        <p>No cycles found for this Jamiya.</p>
      ) : (
        <div className="card-grid">
          {cycles.map((cycle) => (
            <div className="card" key={cycle._id}>
              <h2>Cycle {cycle.cycleNumber}</h2>

              <p>
                <strong>Recipient:</strong>{" "}
                {cycle.recipient?.fullName ||
                  cycle.recipient?.username ||
                  "Unknown"}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {new Date(cycle.dueDate).toLocaleDateString()}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {cycle.status}
              </p>

              <Link to={`/cycles/${cycle._id}`}>
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}

      <br />

      <Link to={`/jamiyas/${jamiyaId}`}>
        Back to Jamiya
      </Link>
    </div>
  );
}

export default Cycles;
