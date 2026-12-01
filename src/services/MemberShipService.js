import api from "./api";

export async function createMembership(MemberShipBody){
  const response = await api.post('/memberships' , MemberShipBody )
  return response.data 
}


export async function getAllMemberships (MemberShipBody){
  const response = await api.get('/memberships' , MemberShipBody )
  return response.data 
}

export async function getMembershipById (MemberShipId) {
    const response = await api.get(`/memberships/${MemberShipId}`)
    return response.data 
}

export async function updateMembership (MemberShipId , MemberShipBody ){
    const response = await api.put(`/memberships/${MemberShipId , MemberShipBody}`)
}

export async function deleteMembership(MemberShipId){
  const response = await api.delete(`/memberships/${MemberShipId}`)   
}