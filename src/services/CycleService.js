import api from "./api";

// Start a Jamiya and generate its cycles and payments
export async function startJamiya(jamiyaId) {
  const response = await api.post(`/cycles/jamiyas/${jamiyaId}/start`);
  return response.data;
}

// Get all cycles for a specific Jamiya
export async function getJamiyaCycles(jamiyaId) {
  const response = await api.get(`/cycles/jamiyas/${jamiyaId}/cycles`);
  return response.data;
}

// Get a specific cycle with its payments
export async function getCycleById(cycleId) {
  const response = await api.get(`/cycles/${cycleId}`);
  return response.data;
}