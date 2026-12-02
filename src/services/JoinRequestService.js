
import api from "./api";

// Submit a join request
export async function createJoinRequest(jamiyaId) {
  const response = await api.post(`/join-requests/jamiyas/${jamiyaId}`);
  return response.data;
}

// Get all join requests for a Jamiya
export async function getJamiyaJoinRequests(jamiyaId) {
  const response = await api.get(`/join-requests/jamiyas/${jamiyaId}`);
  return response.data;
}

// Approve a join request
export async function approveJoinRequest(jamiyaId, requestId) {
  const response = await api.put(
    `/join-requests/jamiyas/${jamiyaId}/${requestId}/approve`
  );
  return response.data;
}

// Reject a join request
export async function rejectJoinRequest(jamiyaId, requestId) {
  const response = await api.put(
    `/join-requests/jamiyas/${jamiyaId}/${requestId}/reject`
  );
  return response.data;
}
