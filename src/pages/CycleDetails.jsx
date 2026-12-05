import { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router";

import { getCycleById, completeCycle } from "../services/cycleService";
import { markPaymentAsPaid, confirmPayment } from "../services/paymentService";
import { getJamiyaById } from "../services/allJamiyaService";
import { useAuth } from "../context/AuthContext";

function CycleDetails() {
  const { cycleId } = useParams();
  const { user } = useAuth();

  const [cycle, setCycle] = useState(null);
  const [payments, setPayments] = useState([]);
  const [isOrganizer, setIsOrganizer] = useState(false);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadCycle = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      setError("");

      const response = await getCycleById(cycleId);

      setCycle(response.cycle);
      setPayments(response.payments || []);

      const jamiyaId = response.cycle.jamiya?._id || response.cycle.jamiya;
      const jamiya = await getJamiyaById(jamiyaId);

      const organizerId = jamiya.organizer?._id || jamiya.organizer;
      setIsOrganizer(String(user?._id) === String(organizerId));

    } catch (err) {
      setError(err.response?.data?.message || "Failed to load cycle details.");
    } finally {
      if (showLoader) setLoading(false);
    }
  }, [cycleId, user]);

  useEffect(() => {
    setCycle(null);
    setPayments([]);
    loadCycle();
  }, [loadCycle]);

  async function handleMarkAsPaid(paymentId) {
    try {
      setActionLoading(paymentId);
      setError("");
      setMessage("");

      await markPaymentAsPaid(paymentId);

      setMessage("Payment marked as paid successfully.");
      await loadCycle(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to mark payment as paid.");
    } finally {
      setActionLoading("");
    }
  }

  async function handleConfirmPayment(paymentId) {
    try {
      setActionLoading(paymentId);
      setError("");
      setMessage("");

      await confirmPayment(paymentId);

      setMessage("Payment confirmed successfully.");
      await loadCycle(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to confirm payment.");
    } finally {
      setActionLoading("");
    }
  }

  async function handleCompleteCycle() {
    const confirmed = window.confirm(
      "Are you sure you want to complete this cycle? This confirms that the recipient has received the payout outside the system."
    );
    if (!confirmed) return;

    try {
      setActionLoading("complete");
      setError("");
      setMessage("");

      const res = await completeCycle(cycleId);

      setMessage(res.message || "Cycle completed successfully!");
      await loadCycle(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to complete the cycle. Make sure all payments are confirmed first."
      );
    } finally {
      setActionLoading("");
    }
  }


  if (loading) return <p>Loading cycle details...</p>;

  if (error && !cycle) return <p>{error}</p>;

  if (!cycle) return <p>Cycle not found.</p>;

  const allPaymentsConfirmed = payments.length > 0 && payments.every(p => p.status === "confirmed");

  return (
    <div className="page-container">
      <h1>Cycle {cycle.cycleNumber}</h1>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}
      {message && <p style={{ color: "green", fontWeight: "bold" }}>{message}</p>}

      <div className="card">
        <h2>Cycle Information</h2>

        <p>
          <strong>Recipient:</strong>{" "}
          {cycle.recipient?.fullName || cycle.recipient?.username || "Unknown"}
        </p>

        <p>
          <strong>Due Date:</strong>{" "}
          {new Date(cycle.dueDate).toLocaleDateString()}
        </p>

        <p>
          <strong>Status:</strong> {cycle.status.toUpperCase()}
        </p>

        <p>
          <strong>Completed At:</strong>{" "}
          {cycle.completedAt
            ? new Date(cycle.completedAt).toLocaleDateString()
            : "Not completed"}
        </p>

        {/* NEW: Complete Cycle Button for Organizer */}
        {isOrganizer && cycle.status === "active" && (
          <button
            onClick={handleCompleteCycle}
            disabled={actionLoading !== "" || !allPaymentsConfirmed}
            style={{
              marginTop: "20px",
              backgroundColor: allPaymentsConfirmed ? "green" : "gray",
              color: "white"
            }}
          >
            {actionLoading === "complete"
              ? "Completing..."
              : allPaymentsConfirmed
                ? "Complete Cycle & Activate Next"
                : "Waiting for all payments to be confirmed..."}
          </button>
        )}
      </div>



      <h2>Member Payments</h2>

      {payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
        <div className="card-grid">
          {payments.map((payment) => {
            const payerId = payment.payer?._id || payment.payer;
            const isMyPayment = String(payerId) === String(user?._id);

            return (
              <div className="card" key={payment._id}>
                <h3>
                  {payment.payer?.fullName || payment.payer?.username || "Unknown Member"}
                </h3>

                <p>
                  <strong>Amount:</strong> {payment.amount} BHD
                </p>

                <p>
                  <strong>Status:</strong> {payment.status.toUpperCase()}
                </p>

                <p>
                  <strong>Paid At:</strong>{" "}
                  {payment.paidAt ? new Date(payment.paidAt).toLocaleDateString() : "Not paid"}
                </p>

                <p>
                  <strong>Confirmed By:</strong>{" "}
                  {payment.confirmedBy?.fullName || payment.confirmedBy?.username || "Not confirmed"}
                </p>

                {cycle.status === "active" && payment.status === "pending" && isMyPayment &&
                  (
                    <button
                      onClick={() => handleMarkAsPaid(payment._id)}
                      disabled={actionLoading !== ""}
                    >
                      {actionLoading === payment._id ? "Processing..." : "Mark as Paid"}
                    </button>
                  )}

                {cycle.status === "active" && payment.status === "paid" && isOrganizer && (
                  <button
                    onClick={() => handleConfirmPayment(payment._id)}
                    disabled={actionLoading !== ""}
                  >
                    {actionLoading === payment._id ? "Processing..." : "Confirm Payment"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      <br />
      <Link to={`/jamiyas/${cycle.jamiya?._id || cycle.jamiya}/cycles`}>
        Back to Cycles
      </Link>
    </div>
  );
}

export default CycleDetails;
