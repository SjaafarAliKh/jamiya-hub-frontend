import { useState, useEffect } from "react"
import { useParams } from "react-router"
import { getAnnouncement } from "../services/AnnouncementService"

function AllAnnouncments() {
  const [announcements, setAnnouncements] = useState([])
  const { jamiyaId } = useParams()

  async function loadAnnouncements() {
    const response = await getAnnouncement(jamiyaId)
    console.log("RESPONSE:", response)
    setAnnouncements(response)
    }

  useEffect(() => {
    loadAnnouncements()
  }, [jamiyaId])

  return (
    <div>
      <h1>All Announcements</h1>
      {announcements.length === 0 ? (
        <p>no announcements to display</p>
      ) : (
        announcements.map((announcement) => (
          <div key={announcement._id}>
            <h2>{announcement.title}</h2>
            <p>{announcement.body}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default AllAnnouncments