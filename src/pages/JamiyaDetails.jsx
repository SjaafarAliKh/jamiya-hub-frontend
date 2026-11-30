import { useParams, Link, useNavigate } from "react-router"
import { useState, useEffect } from "react"
import { getJamiyaById, deleteJamiya } from "../services/allJamiyaService"
import { useAuth } from "../context/AuthContext"
function JamiyaDetails() {
  const [jamiya, setJamiya] = useState(null)
  const { jamiyaId } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    async function loadJamiya() {
      const response = await getJamiyaById(jamiyaId)
      console.log(response)
      setJamiya(response)
    }

    loadJamiya()
  }, [jamiyaId])

  async function handleDeleteJamiya() {
    await deleteJamiya(jamiyaId)
    navigate('/jamiyas')
  }

  return (
    <div>
      <h1>Jamiya Details</h1>
      {jamiya ? (
        <>
          <p>description:{jamiya.description}</p>
          <p>contributionAmount:{jamiya.contributionAmount}</p>
          <p>frequency:{jamiya.frequency}</p>
          <p>startDate:{jamiya.startDate}</p>
          <p>maxMembers:{jamiya.maxMembers}</p>
          <p>status:{jamiya.status}</p>
          <p>by organizer:{jamiya.organizer.username}</p>
        </>
      ) : (
        <p>Loading jamiya details...</p>
      )}
      :null
    </div>
  )
}

export default JamiyaDetails
