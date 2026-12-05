import { useState, useEffect } from "react"
import { Link, useParams } from "react-router"
import { deleteAnnouncement, getAnnouncement } from "../services/announcementService";
import { useAuth } from "../context/AuthContext"
import { getJamiyaById } from "../services/allJamiyaService"


function AllAnnouncments() {
  const [announcements, setAnnouncements] = useState([])
  const [jamiya, setJamiya] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const { jamiyaId } = useParams();
  const { user } = useAuth();

  async function loadAnnouncements() {
    try {
      setLoading(true);
      setError("");
      const jamiyaResponse = await getJamiyaById(jamiyaId);
      setJamiya(jamiyaResponse);

      const response = await getAnnouncement(jamiyaId);
      setAnnouncements(response);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load announcements.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAnnouncements()
  }, [jamiyaId])

  async function handleDeleteAnnouncement(announcementId) {
    if (!window.confirm("Are you sure you want to delete this announcement?")) return;

    try {
      setActionLoading(true);
      setError("");
      await deleteAnnouncement(jamiyaId, announcementId);
      setAnnouncements((prev) => prev.filter((item) => item._id !== announcementId));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete announcement.");
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) return <p>Loading announcements...</p>;
  if (error && !jamiya) return <p style={{ color: "red" }}>{error}</p>;
  if (!jamiya) return <p>Jamiya not found.</p>;

  // Safely compare organizer
  const organizerId = jamiya.organizer?._id || jamiya.organizer;
  const isOrganizer = Boolean(user && String(user._id) === String(organizerId));


  return (
    <div className="page-container">
      <h1>All Announcements</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {isOrganizer && (
        <Link to={`/jamiyas/${jamiyaId}/announcements/create`}>
          + Create Announcement
        </Link>
      )}

      {announcements.length === 0 ? (
        <p>No announcements to display.</p>
      ) : (
        announcements.map((announcement) => (
          <div key={announcement._id} className="card">
            <h2>{announcement.title}</h2>
            <p>{announcement.body}</p>

            {isOrganizer && (
              <div style={{ marginTop: "10px" }}>
                <Link to={`/jamiyas/${jamiyaId}/announcements/${announcement._id}/edit`}>
                  Edit
                </Link>
                {" | "}
                <button
                  onClick={() => handleDeleteAnnouncement(announcement._id)}
                  disabled={actionLoading}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  )
}

export default AllAnnouncments;
