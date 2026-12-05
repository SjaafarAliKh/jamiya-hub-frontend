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
    <div>
      <h1>{jamiya.name} Details</h1>

      {requestMessage && <p style={{ color: "green", fontWeight: "bold" }}>{requestMessage}</p>}
      {requestError && <p style={{ color: "red", fontWeight: "bold" }}>{requestError}</p>}

      <p><strong>Description:</strong> {jamiya.description}</p>
      <p><strong>Contribution Amount:</strong> {jamiya.contributionAmount} BHD</p>
      <p><strong>Frequency:</strong> {jamiya.frequency}</p>
      <p><strong>Start Date:</strong> {new Date(jamiya.startDate).toLocaleDateString()}</p>
      <p><strong>Maximum Members:</strong> {jamiya.maxMembers}</p>
      <p><strong>Status:</strong> {jamiya.status.toUpperCase()}</p>
      <p><strong>Organizer:</strong> {jamiya.organizer?.fullName || "Unknown"}</p>
      <p><strong>Invite Code:</strong> {jamiya.inviteCode}</p>

      <div style={{ marginTop: "20px" }}>
        <Link to={`/jamiyas/${jamiyaId}/announcements`}>Announcements</Link>
        {" | "}
        <Link to="/memberships">Memberships</Link>

        {jamiya.status !== "draft" && (
          <>{" | "}<Link to={`/jamiyas/${jamiyaId}/cycles`}>View Cycles</Link></>
        )}

        {isOrganizer ? (
          <>
            {" | "}<Link to={`/jamiyas/${jamiyaId}/edit`}>Edit Jamiya</Link>
            {" | "}<Link to={`/jamiyas/${jamiyaId}/members`}>Manage Members</Link>
            {" | "}<button onClick={handleDeleteJamiya} disabled={actionLoading}>Delete Jamiya</button>

            {/* NEW: Start Jamiya Button for Organizer */}
            {jamiya.status === "draft" && (
              <>{" | "}<button onClick={handleStartJamiya} disabled={actionLoading} style={{ backgroundColor: 'green', color: 'white' }}>Start Jamiya</button></>
            )}
          </>
        ) : (
          user && jamiya.status === "draft" && (
            <>{" | "}<button onClick={handleJoinRequest} disabled={requestLoading}>{requestLoading ? "Submitting..." : "Request to Join"}</button>
            </>
          )
        )}
      </div>

      <br />
      <Link to="/jamiyas">← Back to All Jamiyas</Link>
    </div>
  );
}

export default JamiyaDetails;
