import { useState, useEffect } from "react"
import { Link ,useParams } from "react-router"
import { deleteAnnouncement , getAnnouncement } from "../services/AnnouncementService"
import { useAuth } from "../context/AuthContext"
import { getJamiyaById } from "../services/allJamiyaService"
  
function AllAnnouncments() {
  const [announcements, setAnnouncements] = useState([])
  const { jamiyaId } = useParams()
 const [jamiya, setJamiya] = useState(null)
const { user } = useAuth()

  async function loadAnnouncements() {
const jamiyaResponse = await getJamiyaById(jamiyaId)
setJamiya(jamiyaResponse)
    const response = await getAnnouncement(jamiyaId)
    console.log("RESPONSE:", response)
    setAnnouncements(response)
    }

  useEffect(() => {
    loadAnnouncements()
  }, [jamiyaId])
   async function handleDeleteAnnouncement(announcementId) {
    await deleteAnnouncement(jamiyaId, announcementId)
    loadAnnouncements()
  }
  return (
    <div>
      <h1>All Announcements</h1>
      {user && jamiya && user._id === jamiya.organizer._id ? (
  <Link to={`/jamiyas/${jamiyaId}/announcements/create`}>Create Announcement</Link>
) : null}
      {announcements.length === 0 ? (
        <p>no announcements to display</p>
      ) : (
        announcements.map((announcement) => (
          <div key={announcement._id}>
            <h2>{announcement.title}</h2>
            <p>{announcement.body}</p>
            <button onClick={() => handleDeleteAnnouncement(announcement._id)}>Delete announcement</button>
            {user && jamiya && user._id === jamiya.organizer._id ? (
              <Link to={`/jamiyas/${jamiyaId}/announcements/${announcement._id}/edit`}>
                Edit
              </Link>
            ) : null}
          </div>
        ))
      )}
    </div>
  )
}

export default AllAnnouncments