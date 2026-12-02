
import { useParams, Link } from "react-router";
import { useState, useEffect } from "react";

import { useAuth } from "../context/AuthContext";

import { getJamiyaById } from "../services/allJamiyaService";
import { getJamiyaMemberships } from "../services/MemberShipService";

import {
  getJamiyaJoinRequests,
  approveJoinRequest,
  rejectJoinRequest
} from "../services/JoinRequestService";

function ManageJamiyaMembers() {
  const [jamiya, setJamiya] = useState(null);
  const [memberships, setMemberships] = useState([]);
  const [joinRequests, setJoinRequests] = useState([]);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");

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
  }

  // Load all join requests
  async function loadJoinRequests() {
    const response = await getJamiyaJoinRequests(jamiyaId);
    setJoinRequests(response);
  }

  // Load all page data
  async function loadPageData() {
    try {
      setLoading(true);
      setError("");

      await Promise.all([
        loadJamiya(),
        loadMemberships(),
        loadJoinRequests()
      ]);

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load Jamiya members."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPageData();
  }, [jamiyaId]);

  // Approve a join request
  async function handleApprove(requestId) {
    try {
      setActionLoading(true);
      setError("");

      await approveJoinRequest(jamiyaId, requestId);

      await loadMemberships();
      await loadJoinRequests();

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to approve join request."
      );
    } finally {
      setActionLoading(false);
    }
  }

  // Reject a join request
  async function handleReject(requestId) {
    try {
      setActionLoading(true);
      setError("");

      await rejectJoinRequest(jamiyaId, requestId);

      await loadJoinRequests();

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to reject join request."
      );
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return <p>Loading Jamiya members...</p>;
  }

  if (error && !jamiya) {
    return <p>{error}</p>;
  }

  if (!jamiya) {
    return <p>Jamiya not found.</p>;
  }

  const isOrganizer =
    user && jamiya.organizer._id === user._id;

  if (!isOrganizer) {
    return <p>Only the organizer can manage Jamiya members.</p>;
  }

  const pendingRequests = joinRequests.filter(
    (request) => request.status === "pending"
  );

  return (
    <div>
      <h1>Manage Jamiya Members</h1>

      <h2>{jamiya.name}</h2>

      <p>Status: {jamiya.status}</p>
      <p>Maximum Members: {jamiya.maxMembers}</p>
      <p>Current Members: {memberships.filter(
        (membership) => membership.status === "active"
      ).length}</p>

      {error && <p>{error}</p>}

      <hr />

      {/* Jamiya Members */}
      <section>
        <h2>Jamiya Members</h2>

        {memberships.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Role</th>
                <th>Payout Position</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {memberships.map((membership) => (
                <tr key={membership._id}>
                  <td>{membership.user.fullName}</td>
                  <td>{membership.user.username}</td>
                  <td>{membership.role}</td>
                  <td>{membership.payoutPosition || "Not assigned"}</td>
                  <td>{membership.status}</td>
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
          <table>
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
                  <td>{request.user.fullName}</td>
                  <td>{request.user.username}</td>
                  <td>
                    {new Date(request.createdAt).toLocaleDateString()}
                  </td>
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
