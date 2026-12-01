import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { getAnnouncement , updateAnnouncement } from "../services/AnnouncementService"
import { getJamiyaById } from "../services/allJamiyaService"
import { useAuth } from "../context/AuthContext"

function UpdateAnnouncement() {
  const [formData, setFormData] = useState({
    title: '',
    body: ''
  })
  const [jamiya, setJamiya] = useState(null)
  const { jamiyaId, announcementId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  async function loadJamiya() {
    const response = await getJamiyaById(jamiyaId)
    setJamiya(response)
    const announcements = await getAnnouncement(jamiyaId)
    const current = announcements.find((item) => item._id === announcementId)
    if (current) setFormData(current)
  }

  useEffect(() => {
    loadJamiya()
  }, [jamiyaId , announcementId])

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await updateAnnouncement(jamiyaId, announcementId, formData)
    navigate(`/jamiyas/${jamiyaId}/announcements`)
  }

  if (!jamiya) {
    return <p>Loading...</p>
  }

  if (!user || user._id !== jamiya.organizer._id) {
    return <p>you are not authorized to edit this announcement</p>
  }

  return (
    <div>
      <h1>Update Announcement</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="body">Body:</label>
          <textarea
            id="body"
            name="body"
            value={formData.body}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Update Announcement</button>
      </form>
    </div>
  )
}

export default UpdateAnnouncement