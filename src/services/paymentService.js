
import api from "./api";

// Get all payments for the logged-in user
export async function getMyPayments() {
  const response = await api.get("/payments/my");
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

// Mark my payment as paid
export async function markPaymentAsPaid(paymentId) {
  const response = await api.put(
    `/payments/${paymentId}/mark-paid`
  );
  return response.data;
}

// Organizer confirms payment
export async function confirmPayment(paymentId) {
  const response = await api.put(
    `/payments/${paymentId}/confirm`
  );
  return response.data;
}
