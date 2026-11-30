import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getJamiyas } from "../services/allJamiyaService"

function AllJamiya() {
  const [jamiyas, setJamiyas] = useState([])

  async function loadJamiyas() {
    const response = await getJamiyas()
    setJamiyas(response)
  }

  useEffect(() => {
    loadJamiyas()
  }, [])

  return (
    <div>
      <h1>all jamiyas</h1>
      {jamiyas.map((oneJamiya) => (
        <div key={oneJamiya._id}>
          <h2>{oneJamiya.name}</h2>
          <Link to={`/jamiyas/${oneJamiya._id}`}> see more </Link>
        </div>
      ))}
    </div>
  )
}

export default AllJamiya
