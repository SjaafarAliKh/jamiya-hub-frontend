import { useState } from "react"
import { useNavigate } from "react-router"
import { createJamiya } from "../services/allJamiyaService"

function CreateJamiya() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    contributionAmount: '',
    frequency: 'weekly',
    startDate: '',
    maxMembers: ''
  })
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault()
    try {
      setSubmitting(true);
      setError("");

      // Basic frontend validation
      if (Number(formData.contributionAmount) <= 0 || Number(formData.maxMembers) < 2) {
        throw new Error("Amount must be greater than 0, and max members must be at least 2.");
      }

      await createJamiya(formData);
      navigate('/jamiyas');


    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to create Jamiya.");
      setSubmitting(false);
    }

  }
  return (
    <div>
      <h1>Create jamiya</h1>

      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Description:</label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div>
          <label htmlFor="contributionAmount">Contribution Amount (BHD):</label>
          <input
            type="number"
            id="contributionAmount"
            name="contributionAmount"
            min="1"
            value={formData.contributionAmount}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="frequency">Frequency:</label>
          <select onChange={handleChange} name="frequency" id="frequency" value={formData.frequency}>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <div>
          <label htmlFor="startDate">Start Date:</label>
          <input
            type="date"
            id="startDate"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="maxMembers">Max Members:</label>
          <input
            type="number"
            id="maxMembers"
            name="maxMembers"
            min="2"
            value={formData.maxMembers}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create Jamiya"}
        </button>
      </form>
    </div>
  )
}
export default CreateJamiya;

