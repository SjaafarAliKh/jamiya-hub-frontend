import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getJamiyaById, updateJamiya } from "../services/allJamiyaService";

function UpdateJamiya() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    contributionAmount: '',
    frequency: 'weekly',
    startDate: '',
    maxMembers: ''
  })
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate()
  const { jamiyaId } = useParams();

  useEffect(() => {
    async function loadJamiya() {
      try {
        setLoading(true);
        const response = await getJamiyaById(jamiyaId);

        const formattedDate = response.startDate
          ? new Date(response.startDate).toISOString().slice(0, 10)
          : '';

        setFormData({
          name: response.name || '',
          description: response.description || '',
          contributionAmount: response.contributionAmount || '',
          frequency: response.frequency || 'weekly',
          startDate: formattedDate,
          maxMembers: response.maxMembers || ''
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load Jamiya.");
      } finally {
        setLoading(false);
      }
    }

    loadJamiya();
  }, [jamiyaId]);

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      setSubmitting(true);
      setError("");

      // Send only allowed fields (Backend ignores the rest)
      await updateJamiya(jamiyaId, {
        name: formData.name,
        description: formData.description,
        contributionAmount: formData.contributionAmount,
        frequency: formData.frequency,
        startDate: formData.startDate,
        maxMembers: formData.maxMembers
      });

      navigate(`/jamiyas/${jamiyaId}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update Jamiya.");
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading Jamiya...</p>;

  return (
    <div className="page-container">
      <h1>Edit Jamiya</h1>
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
          <label htmlFor="contributionAmount">Contribution Amount:</label>
          <input
            type="number"
            id="contributionAmount"
            name="contributionAmount"
            value={formData.contributionAmount}
            onChange={handleChange}
            min="1"
            required
          />
        </div>
        <div>
          <label htmlFor="frequency">Frequency:</label>
          <select
            id="frequency"
            name="frequency"
            value={formData.frequency}
            onChange={handleChange}
          >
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
            value={formData.startDate.slice(0, 10)}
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
            value={formData.maxMembers}
            onChange={handleChange}
            min="2"
            required
          />
        </div>


        <button type="submit" disabled={submitting} >
          {submitting ? "Updating..." : "Update Jamiya"}
        </button>
      </form>
    </div>
  )
}

export default UpdateJamiya;
