import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router"
import { createAnnouncement } from "../services/AnnouncementService"
import { getJamiyaById } from "../services/allJamiyaService"
import { useAuth } from "../context/AuthContext"

function CreateAnnouncement() {
  const [formData, setFormData] = useState({
    title: '',
    body: ''
  })
  const { jamiyaId } = useParams()
  const { user } = useAuth()
  const [jamiya, setJamiya] = useState(null)
  const navigate = useNavigate()

  async function loadJamiya() {
    const response = await getJamiyaById(jamiyaId)
    setJamiya(response)
  }

  useEffect(() => {
    loadJamiya()
  }, [jamiyaId])

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await createAnnouncement(jamiyaId, formData)
    navigate(`/jamiyas/${jamiyaId}/announcements`)
  }

  if (!jamiya) {
    return <p>Loading...</p>
  }

  if (!user || user._id !== jamiya.organizer._id) {
    return <p>you are not authorized to create an announcement for this jamiya</p>
  }

  return (
    <div>
      <h1>Create Announcement</h1>
      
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
        <button type="submit">Create Announcement</button>
      </form>
    </div>
  )
}

export default CreateAnnouncement