import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { getJamiyaById, deleteJamiya } from "../services/allJamiyaService";
import { createJoinRequest } from "../services/joinRequestService";
import { useAuth } from "../context/AuthContext";

import api from "../services/api";

function JamiyaDetails() {
  const [jamiya, setJamiya] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [actionLoading, setActionLoading] = useState(false);

  const [requestLoading, setRequestLoading] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestError, setRequestError] = useState("");

  const { jamiyaId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();


  async function loadJamiya() {
    try {
      setLoading(true);
      setError("");
      const response = await getJamiyaById(jamiyaId);
      setJamiya(response);
    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to load jamiya details."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJamiya();
  }, [jamiyaId]);

  async function handleDeleteJamiya() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this jamiya?"
    );

    if (!confirmed) return;

    try {
      setActionLoading(true);
      await deleteJamiya(jamiyaId);
      navigate("/jamiyas");
    } catch (error) {
      setRequestError(error.response?.data?.message || "Failed to delete jamiya.");
      setActionLoading(false);
    }
  }

  async function handleJoinRequest() {
    try {
      setRequestLoading(true);
      setRequestMessage("");
      setRequestError("");
      await createJoinRequest(jamiyaId);
      setRequestMessage("Join request submitted successfully.");
    } catch (error) {
      setRequestError(
        error.response?.data?.message || error.response?.data?.error || "Failed to submit join request."
      );
    } finally {
      setRequestLoading(false);
    }
  }

  async function handleStartJamiya() {
    if (!window.confirm("Are you sure you want to start this Jamiya? This action cannot be undone.")) return;
    try {
      setActionLoading(true);
      setRequestError("");
      await api.post(`/cycles/jamiyas/${jamiyaId}/start`);
      setRequestMessage("Jamiya started successfully! Redirecting...");
      setTimeout(() => navigate(`/jamiyas/${jamiyaId}/cycles`), 1500);
    } catch (error) {
      setRequestError(error.response?.data?.message || "Failed to start Jamiya.");
      setActionLoading(false);
    }
  }

  if (loading) {
    return <p>Loading jamiya details...</p>;
  }

  if (error || !jamiya) {
    return (
      <div>
        <p>{error || "Jamiya not found."}</p>
        <Link to="/jamiyas">Back to Jamiyas</Link>
      </div>
    );
  }

  const organizerId = jamiya.organizer?._id || jamiya.organizer;
  const isOrganizer = Boolean(user && String(user._id) === String(organizerId));

  return (
    <div className="page-container">
      <h1>{jamiya.name} Details</h1>

      {requestMessage && <p style={{ color: "var(--success)", fontWeight: "bold", marginBottom: "15px" }}>{requestMessage}</p>}
      {requestError && <p style={{ color: "var(--danger)", fontWeight: "bold", marginBottom: "15px" }}>{requestError}</p>}

      {/* Use the details-grid class for a clean card layout */}
      <div className="details-grid">
        <div className="details-item">
          <strong>Description</strong>
          <span>{jamiya.description || "No description provided."}</span>
        </div>
        <div className="details-item">
          <strong>Contribution Amount</strong>
          <span>{jamiya.contributionAmount} BHD</span>
        </div>
        <div className="details-item">
          <strong>Frequency</strong>
          <span>{jamiya.frequency}</span>
        </div>
        <div className="details-item">
          <strong>Start Date</strong>
          <span>{new Date(jamiya.startDate).toLocaleDateString()}</span>
        </div>
        <div className="details-item">
          <strong>Maximum Members</strong>
          <span>{jamiya.maxMembers}</span>
        </div>
        <div className="details-item">
          <strong>Status</strong>
          <span className={`status-badge status-${jamiya.status}`}>
            {jamiya.status.toUpperCase()}
          </span>
        </div>
        <div className="details-item">
          <strong>Organizer</strong>
          <span>{jamiya.organizer?.fullName || "Unknown"}</span>
        </div>
        <div className="details-item">
          <strong>Invite Code</strong>
          <span style={{ fontFamily: "monospace", letterSpacing: "1px" }}>{jamiya.inviteCode}</span>
        </div>
      </div>

      {/* Action links styled as buttons/badges */}
      <div className="action-links">
        <Link to={`/jamiyas/${jamiyaId}/announcements`} className="btn-secondary" style={{ textDecoration: 'none' }}>
          Announcements
        </Link>
        <Link to="/memberships" className="btn-secondary" style={{ textDecoration: 'none' }}>
          Memberships
        </Link>

        {jamiya.status !== "draft" && (
          <Link to={`/jamiyas/${jamiyaId}/cycles`} className="btn-secondary" style={{ textDecoration: 'none' }}>
            View Cycles
          </Link>
        )}

        {isOrganizer ? (
          <>
            <Link to={`/jamiyas/${jamiyaId}/edit`} className="btn-secondary" style={{ textDecoration: 'none' }}>
              Edit Jamiya
            </Link>
            <Link to={`/jamiyas/${jamiyaId}/members`} className="btn-secondary" style={{ textDecoration: 'none' }}>
              Manage Members
            </Link>
            <button onClick={handleDeleteJamiya} disabled={actionLoading} className="btn-danger">
              Delete Jamiya
            </button>

            {jamiya.status === "draft" && (
              <button onClick={handleStartJamiya} disabled={actionLoading} className="btn-success">
                Start Jamiya
              </button>
            )}
          </>
        ) : (
          user && jamiya.status === "draft" && (
            <button onClick={handleJoinRequest} disabled={requestLoading} className="btn-success">
              {requestLoading ? "Submitting..." : "Request to Join"}
            </button>
          )
        )}
      </div>

      <div style={{ marginTop: "30px" }}>
        <Link to="/jamiyas" style={{ fontWeight: "600" }}>← Back to All Jamiyas</Link>
      </div>
    </div>
  );
}

export default JamiyaDetails;
