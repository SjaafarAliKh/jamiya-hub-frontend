import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getMembershipById, updateMembership  } from "../services/MemberShipService";

function UpdateMemberShip() {
    const [users, setUsers] = useState(null)
  const [jamiyas, setJamiyas] = useState(null)
  const [formData, setFormData] = useState({
    jamiya: '',
    user: '',
    payoutPosition: ''
  })
  const navigate = useNavigate()
  const { membershipId } = useParams();

  async function loadMembership() {
    const response = await getMembershipById(membershipId);
    console.log(response)
    setFormData(response);
}
useEffect(() => {
    loadMembership();
}, []);

function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
}
async function handleSubmit(event) {
    event.preventDefault();

    const response = await updateMembership(membershipId, formData);
    navigate("/memberships");
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="jamiya">Jamiya:</label>
        <input
          type="text"
          id="jamiya"
          name="jamiya"
          value={formData.jamiya}
          onChange={handleChange}
        />
        <label htmlFor="user">User:</label>
        <input
          type="text"
          id="user"
          name="user"
          value={formData.user}
          onChange={handleChange}
        />
        <label htmlFor="payoutPosition">Payout Position:</label>
        <input
          type="text"
          id="payoutPosition"
          name="payoutPosition"
          value={formData.payoutPosition}
          onChange={handleChange}
        />
        <button type="submit">Update Membership</button>
      </form>
    </div>
  )
}

export default UpdateMemberShip
