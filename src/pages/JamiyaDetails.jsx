import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";

import { getJamiyaById, deleteJamiya } from "../services/allJamiyaService";

import { createJoinRequest } from "../services/JoinRequestService";
import { useAuth } from "../context/AuthContext";

function JamiyaDetails() {
  const [jamiya, setJamiya] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      await deleteJamiya(jamiyaId);
      navigate("/jamiyas");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to delete jamiya."
      );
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

  const isOrganizer = user &&
    user._id === jamiya.organizer._id;

  return (
    <div>
      <h1>Jamiya Details</h1>

      <p>Description: {jamiya.description}</p>

      <p>
        Contribution Amount: {jamiya.contributionAmount} BHD
      </p>

      <p>Frequency: {jamiya.frequency}</p>

      <p>
        Start Date:{" "}
        {new Date(jamiya.startDate).toLocaleDateString()}
      </p>

      <p>Maximum Members: {jamiya.maxMembers}</p>

      <p>Status: {jamiya.status}</p>

      <p>
        Organizer: {jamiya.organizer?.fullName}
      </p>

      <div>
        <Link to={`/jamiyas/${jamiyaId}/announcements`}>
          Announcements
        </Link>

        {" | "}

        <Link to="/memberships">
          Memberships
        </Link>

        {isOrganizer ? (
          <>
            {" | "}

            <Link to={`/jamiyas/${jamiyaId}/edit`}>
              Edit Jamiya
            </Link>

            {" | "}

            <Link to={`/jamiyas/${jamiyaId}/members`}>
              Manage Members
            </Link>

            {" | "}

            <button onClick={handleDeleteJamiya}>
              Delete Jamiya
            </button>
          </>
        ) : (
          user && jamiya.status === "draft" && (
            <>
              {" | "}

              <button
                onClick={handleJoinRequest}
                disabled={requestLoading}
              >
                {requestLoading
                  ? "Submitting..."
                  : "Request to Join"}
              </button>
            </>
          )
        )}

        <br />
        <br />

        <Link to="/jamiyas">
          Back to All Jamiyas
        </Link>

        {" | "}

        <Link to="/my-jamiyas">
          My Jamiyas
        </Link>
      </div>

      {requestMessage && (
        <p>{requestMessage}</p>
      )}

      {requestError && (
        <p>{requestError}</p>
      )}
    </div>
  );
}

export default JamiyaDetails;
