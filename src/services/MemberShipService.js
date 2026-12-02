import api from "./api";

// Get all memberships for the logged-in user
export async function getAllMemberships() {
  const response = await api.get('/memberships')
  return response.data;
}

// Get a specific membership by its ID
export async function getMembershipById(MemberShipId) {
  const response = await api.get(`/memberships/${MemberShipId}`)
  return response.data;
}

// Update a specific membership
export async function updateMembership(MemberShipId, MemberShipBody) {
  const response = await api.put(
    `/memberships/${MemberShipId}`, 
    MemberShipBody
  )
  return response.data;
}

// Soft delete a specific membership
export async function deleteMembership(MemberShipId) {
  const response = await api.delete(`/memberships/${MemberShipId}`)
  return response.data;
}

// Get all memberships for a specific Jamiya
export async function getJamiyaMemberships(jamiyaId) {
  const response = await api.get(`/memberships/jamiyas/${jamiyaId}`);
  return response.data;
}
