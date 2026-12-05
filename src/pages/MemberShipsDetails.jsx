
import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import {
  getMembershipById,
  deleteMembership
} from "../services/membershipService";

function MemberShipsDetails() {
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { membershipId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadMembership() {
      try {
        const response = await getMembershipById(membershipId);
        setMembership(response);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load membership details."
        );
      } finally {
        setLoading(false);
      }
    }

    loadMembership();
  }, [membershipId]);

  async function handleDeleteMembership() {
    try {
      await deleteMembership(membershipId);
      navigate("/memberships");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to delete membership."
      );
    }
  }

  if (loading) {
    return <p>Loading membership details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!membership) {
    return <p>Membership not found.</p>;
  }

  return (
    <div className="page-container">
      <h1>Membership Details</h1>

      <div className="card">
        <h2>{membership.jamiya?.name || "Jamiya"}</h2>

        <p>
          <strong>Role:</strong> {membership.role}
        </p>

        <p>
          <strong>Contribution:</strong>{" "}
          {membership.jamiya?.contributionAmount ?? "N/A"} BHD
        </p>

        <p>
          <strong>Frequency:</strong>{" "}
          {membership.jamiya?.frequency ?? "N/A"}
        </p>

        <p>
          <strong>Payout Position:</strong>{" "}
          {membership.payoutPosition ?? "Not assigned"}
        </p>

        <p>
          <strong>Status:</strong> {membership.status}
        </p>

        <p>
          <strong>Joined At:</strong>{" "}
          {membership.createdAt
            ? new Date(membership.createdAt).toLocaleDateString()
            : "N/A"}
        </p>

        <div>
          <Link to={`/memberships/${membershipId}/edit`}>
            Edit Membership
          </Link>

          <button onClick={handleDeleteMembership}>
            Delete Membership
          </button>

          <Link to="/memberships">
            Back to Memberships
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MemberShipsDetails;
