import api from "./api";

export async function getAllMemberships() {
  const response = await api.get('/memberships')
  return response.data;
}

export async function getMembershipById(MemberShipId) {
  const response = await api.get(`/memberships/${MemberShipId}`)
  return response.data;
}

export async function updateMembership(MemberShipId, MemberShipBody) {
  const response = await api.put(
    `/memberships/${MemberShipId}`, 
    MemberShipBody
  )
  return response.data;
}

export async function deleteMembership(MemberShipId) {
  const response = await api.delete(`/memberships/${MemberShipId}`)
  return response.data;
}

