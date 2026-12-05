import { useParams, Link } from "react-router";
import { useState, useEffect, useCallback } from "react";

import { useAuth } from "../context/AuthContext";

import { getJamiyaById } from "../services/allJamiyaService";
import {
  getJamiyaMemberships,
  updateMembership,
  deleteMembership
} from "../services/membershipService";

import {
  getJamiyaJoinRequests,
  approveJoinRequest,
  rejectJoinRequest
} from "../services/joinRequestService";

function ManageJamiyaMembers() {
  const [jamiya, setJamiya] = useState(null);
  const [memberships, setMemberships] = useState([]);
  const [joinRequests, setJoinRequests] = useState([]);
  const [payoutPositions, setPayoutPositions] = useState({});

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const { jamiyaId } = useParams();
  const { user } = useAuth();

  // Load Jamiya details
  async function loadJamiya() {
    const response = await getJamiyaById(jamiyaId);
    setJamiya(response);
  }

  // Load all Jamiya memberships
  async function loadMemberships() {
    const response = await getJamiyaMemberships(jamiyaId);

    setMemberships(response);

    // Store each member's current payout position
    const positions = {};

    response.forEach((membership) => {
      positions[membership._id] = membership.payoutPosition || "";
    });

    setPayoutPositions(positions);
  }

  // Load all join requests
  async function loadJoinRequests() {
    const response = await getJamiyaJoinRequests(jamiyaId);
    setJoinRequests(response);
  }

  // Load all page data safely (without Promise.all crash risk)
  const loadPageData = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      setError("");
      setMessage("");

      await loadJamiya();

      try { await loadMemberships(); } catch (e) { console.error("Memberships failed", e); }
      try { await loadJoinRequests(); } catch (e) { console.error("Join requests failed", e); }

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load Jamiya members."
      );
    } finally {
      if (showLoader) setLoading(false);
    }
  }, [jamiyaId]);

  useEffect(() => {
    loadPageData();
  }, [loadPageData]);


  // Approve a join request
  async function handleApprove(requestId) {
    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      await approveJoinRequest(jamiyaId, requestId);
      
      await loadPageData(false); // Silent refresh
      setMessage("Join request approved successfully.");


    } catch (error) {
      setError(error.response?.data?.message || "Failed to approve join request.");
    } finally {
      setActionLoading(false);
    }
  }

  // Reject a join request
  async function handleReject(requestId) {
    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      await rejectJoinRequest(jamiyaId, requestId);
      setMessage("Join request rejected.");

      await loadJoinRequests();

    } catch (error) {
      setError(error.response?.data?.message || "Failed to reject join request.");
    } finally {
      setActionLoading(false);
    }
  }

  // Update a member's payout position
  async function handleUpdatePosition(membershipId) {
    try {
      const payoutPosition = Number(payoutPositions[membershipId]);

      if (!Number.isInteger(payoutPosition) || payoutPosition < 1) {
        setError("Payout position must be a positive integer.");
        return;
      }

      setActionLoading(true);
      setError("");
      setMessage("");

      await updateMembership(membershipId, { payoutPosition });
      setMessage("Payout position updated.");

      await loadMemberships();

    } catch (error) {
      setError(error.response?.data?.message || "Failed to update payout position.");
    } finally {
      setActionLoading(false);
    }
  }


  // Deactivate a member
  async function handleDeactivate(membershipId) {
    const confirmed = window.confirm("Are you sure you want to deactivate this member?");

    if (!confirmed) return;

    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      await deleteMembership(membershipId);
      setMessage("Member deactivated.");

      await loadMemberships();

    } catch (error) {
      setError(error.response?.data?.message || "Failed to deactivate member.");
    } finally {
      setActionLoading(false);
    }
  }

  // Reactivate an inactive member
  async function handleActivate(membershipId) {
    const payoutPosition = Number(payoutPositions[membershipId]);

    if (!Number.isInteger(payoutPosition) || payoutPosition < 1) {
      setError("Please enter a valid payout position.");
      return;
    }

    try {
      setActionLoading(true);
      setError("");
      setMessage("");

      await updateMembership(membershipId, {
        status: "active",
        payoutPosition: payoutPosition
      });
      setMessage("Member reactivated.");

      await loadMemberships();

    } catch (error) {
      setError(error.response?.data?.message || "Failed to activate member.");
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return <p>Loading Jamiya members...</p>;

  if (error && !jamiya) return <p>{error}</p>;

  if (!jamiya) return <p>Jamiya not found.</p>;

  // Safely compare IDs
  const organizerId = jamiya.organizer?._id || jamiya.organizer;
  const isOrganizer = String(user?._id) === String(organizerId);

  if (!isOrganizer) {
    return <p>Only the organizer can manage Jamiya members.</p>;
  }

  const pendingRequests = joinRequests.filter((request) => request.status === "pending");

  return (
    <div className="page-container">
      <h1>Manage Jamiya Members</h1>

      <h2>{jamiya.name}</h2>

      <p>Status: {jamiya.status}</p>
      <p>Maximum Members: {jamiya.maxMembers}</p>

      <p>
        Current Members: {" "}
        {memberships.filter((membership) => membership.status === "active").length}
      </p>

      {jamiya.status !== "draft" && (
        <p style={{ color: "orange", fontWeight: "bold" }}>
          Membership management is locked because this Jamiya has started.
        </p>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}


      <hr />

      {/* Jamiya Members */}
      <section>
        <h2>Jamiya Members</h2>

        {memberships.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Role</th>
                <th>Payout Position</th>
                <th>Status</th>
                {jamiya.status === "draft" && <th>Actions</th>}
              </tr>
            </thead>

            <tbody>
              {memberships.map((membership) => (
                <tr key={membership._id}>
                  <td>{membership.user?.fullName || "Unknown"}</td>
                  <td>{membership.user?.username || "Unknown"}</td>
                  <td>{membership.role}</td>

                  <td>
                    {jamiya.status === "draft" && membership.role !== "organizer" ?
                      (
                        <input
                          type="number"
                          min="1"
                          value={payoutPositions[membership._id] ?? ""}
                          onChange={(event) =>
                            setPayoutPositions({
                              ...payoutPositions,
                              [membership._id]: event.target.value
                            })
                          }
                          disabled={actionLoading}
                        />
                      ) : (
                        membership.payoutPosition || "Not assigned"
                      )}
                  </td>

                  <td>{membership.status}</td>

                  {jamiya.status === "draft" && (
                    <td>
                      {membership.role !== "organizer" && (
                        <>
                          {membership.status === "active" ? (
                            <>
                              <button
                                onClick={() => handleUpdatePosition(membership._id)}
                                disabled={actionLoading}
                              >
                                Save Position
                              </button>

                              <button
                                onClick={() => handleDeactivate(membership._id)}
                                disabled={actionLoading}
                              >
                                Deactivate
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => handleActivate(membership._id)}
                              disabled={actionLoading}
                            >
                              Activate
                            </button>
                          )}
                        </>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No members found.</p>
        )}
      </section>

      <hr />

      {/* Join Requests */}
      <section>
        <h2>Join Requests</h2>
        <p>Pending Requests: {pendingRequests.length}</p>

        {pendingRequests.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Request Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {pendingRequests.map((request) => (
                <tr key={request._id}>
                  <td>{request.user?.fullName || "Unknown"}</td>
                  <td>{request.user?.username || "Unknown"}</td>
                  <td>
                    {new Date(request.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      onClick={() => handleApprove(request._id)}
                      disabled={actionLoading || jamiya.status !== "draft"}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(request._id)}
                      disabled={actionLoading || jamiya.status !== "draft"}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No pending join requests.</p>
        )}
      </section>

      <hr />

      <Link to={`/jamiyas/${jamiyaId}`}>
        Back to Jamiya Details
      </Link>
    </div>
  );
}

export default ManageJamiyaMembers;
