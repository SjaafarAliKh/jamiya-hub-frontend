import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { createAnnouncement } from "../services/announcementService";
import { getJamiyaById } from "../services/allJamiyaService";
import { useAuth } from "../context/AuthContext";


function CreateAnnouncement() {
  const [formData, setFormData] = useState({ title: "", body: "" });
  const [jamiya, setJamiya] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const { jamiyaId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();


  useEffect(() => {
    async function loadJamiya() {
      try {
        const response = await getJamiyaById(jamiyaId)
        setJamiya(response)
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load Jamiya.");
      } finally {
        setLoading(false);
      }
    }
    loadJamiya()
  }, [jamiyaId])

  function handleChange(event) {
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.title.trim() || !formData.body.trim()) {
      setError("Title and body cannot be empty.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      await createAnnouncement(jamiyaId, formData)
      navigate(`/jamiyas/${jamiyaId}/announcements`)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create announcement.");
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (!jamiya) return <p>Jamiya not found.</p>;

  const organizerId = jamiya.organizer?._id || jamiya.organizer;
  const isOrganizer = String(user?._id) === String(organizerId);

  if (!isOrganizer) {
    return <p>Only the organizer can create announcements for this Jamiya.</p>;
  }

  return (
    <div className="page-container">
      <h1>Create Announcement</h1>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="body">Body:</label>
          <textarea
            id="body"
            name="body"
            value={formData.body}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create Announcement"}
        </button>
      </form>
    </div>
  );
}

export default CreateAnnouncement;