import api from "./api";

// Get all cycles for a specific Jamiya
export async function getJamiyaCycles(jamiyaId) {
  const response = await api.get(`/cycles/jamiyas/${jamiyaId}/cycles`);
  return response.data;
}

// Get a specific cycle
export async function getCycleById(cycleId) {
  const response = await api.get(`/cycles/${cycleId}`);
  return response.data;
}

// Complete a cycle (requires explicit payout confirmation)
export async function completeCycle(cycleId) {
  const response = await api.put(`/cycles/${cycleId}/complete`, {
    payoutConfirmed: true
  });
  return response.data;
}
