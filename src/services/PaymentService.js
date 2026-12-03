import api from "./api";

// Get all payments for the logged-in user
export async function getMyPayments() {
  const response = await api.get("/payments/my");
  return response.data;
}

// Mark a payment as paid (member)
export async function markPaymentAsPaid(paymentId) {
  const response = await api.put(`/payments/${paymentId}/mark-paid`);
  return response.data;
}

// Confirm a payment (organizer)
export async function confirmPayment(paymentId) {
  const response = await api.put(`/payments/${paymentId}/confirm`);
  return response.data;
}

// Get all payments for a specific cycle
export async function getCyclePayments(cycleId) {
  const response = await api.get(`/payments/cycles/${cycleId}`);
  return response.data;
}

// Get all payments for a specific Jamiya
export async function getJamiyaPayments(jamiyaId) {
  const response = await api.get(`/payments/jamiyas/${jamiyaId}`);
  return response.data;
}