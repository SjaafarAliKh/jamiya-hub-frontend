import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";

import { getJamiyaById, deleteJamiya } from "../services/allJamiyaService";
import { createJoinRequest } from "../services/JoinRequestService";
import { useAuth } from "../context/AuthContext";

function JamiyaDetails() {
  const [jamiya, setJamiya] = useState(null)
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");
  const [requestError, setRequestError] = useState("");

  const { jamiyaId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    async function loadJamiya() {
      const response = await getJamiyaById(jamiyaId)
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
          <p>by organizer:{jamiya.organizer.fullName}</p>
          <div>
            <Link to={`/jamiyas/${jamiyaId}/announcements`}>Announcements</Link>

            {user && user._id === jamiya.organizer._id ? (
              <>
                <Link to={`/jamiyas/${jamiyaId}/edit`}>Edit Jamiya</Link>
                <Link to={`/jamiyas/${jamiyaId}/members`}>Manage Members</Link>
                <button onClick={handleDeleteJamiya}>Delete Jamiya</button>
              </>
            ) : null}

            {user && user._id === jamiya.organizer._id ? (
              <>
                <Link to={`/jamiyas/${jamiyaId}/edit`}>Edit Jamiya</Link>
                <button onClick={handleDeleteJamiya}>Delete Jamiya</button>
              </>
            ) : null}

            <Link to="/jamiyas">Back to Jamiyas</Link>
          </div>
        </>
      ) : (
        <p>Loading jamiya details...</p>
      )}

    </div>
  )
}

export default JamiyaDetails;
