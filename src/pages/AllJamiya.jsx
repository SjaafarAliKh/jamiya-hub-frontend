import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getJamiyas } from "../services/allJamiyaService"

function AllJamiya() {
  const [jamiyas, setJamiyas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadJamiyas() {
    try {
      setLoading(true)
      const response = await getJamiyas()
      setJamiyas(response)
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load Jamiyas.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadJamiyas()
  }, [])


  if (loading) return <p>Loading Jamiyas...</p>
  if (error) return <p style={{ color: "red" }}>{error}</p>
  if (jamiyas.length === 0) return <p>No draft Jamiyas available to join right now.</p>

  return (
    <div>
      <h1>All jamiyas</h1>
      {jamiyas.map((oneJamiya) => (
        <div key={oneJamiya._id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>

          <h2>{oneJamiya.name}</h2>
          <p>{oneJamiya.description}</p>
          <p>Amount: {oneJamiya.contributionAmount} BHD | Frequency: {oneJamiya.frequency}</p>
          <Link to={`/jamiyas/${oneJamiya._id}`}> View Details </Link>
        </div>
      ))}
    </div>
  )
}

export default AllJamiya;
