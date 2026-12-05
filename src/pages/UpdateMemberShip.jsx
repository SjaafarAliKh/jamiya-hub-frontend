
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getMembershipById,
  updateMembership
} from "../services/membershipService";

function UpdateMemberShip() {
  const [membership, setMembership] = useState(null);
  const [payoutPosition, setPayoutPosition] = useState("");

  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { membershipId } = useParams();

  useEffect(() => {
    async function loadMembership() {
      try {
        const response = await getMembershipById(membershipId);

        setMembership(response);
        setPayoutPosition(response.payoutPosition ?? "");
      } catch (err) {
        setError("Failed to load membership.");
      }
    }

    loadMembership();
  }, [membershipId]);

  function handleChange(event) {
    setPayoutPosition(event.target.value);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      await updateMembership(membershipId, {
        payoutPosition:
          payoutPosition === "" ? null : Number(payoutPosition)
      });

      navigate("/memberships");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to update membership."
      );
    }
  }

  if (error) return <p>{error}</p>;
  if (!membership) return <p>Loading membership...</p>;

  const jamiyaName =
    membership.jamiya?.name || "Unknown Jamiya";

  const userName =
    membership.user?.name ||
    membership.user?.fullName ||
    membership.user?.email ||
    "Unknown User";

  return (
    <div className="page-container">
      <h1>Edit Membership</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="jamiya">Jamiya:</label>
        <input
          type="text"
          id="jamiya"
          value={jamiyaName}
          readOnly
        />

        <label htmlFor="user">User:</label>
        <input
          type="text"
          id="user"
          value={userName}
          readOnly
        />

        <label htmlFor="payoutPosition">
          Payout Position:
        </label>
        <input
          type="number"
          id="payoutPosition"
          name="payoutPosition"
          min="1"
          value={payoutPosition}
          onChange={handleChange}
        />

        <button type="submit">
          Update Membership
        </button>
      </form>
    </div>
  );
}

export default UpdateMemberShip;
