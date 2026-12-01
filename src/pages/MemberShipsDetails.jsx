import { useParams, Link, useNavigate } from "react-router"
import { useState, useEffect } from "react"
import { getMembershipById , deleteMembership } from "../services/allJamiyaService"
import { useAuth } from "../context/AuthContext"


function MemberShipsDetails() {
    const [membership, setMembership] = useState(null)
    const { membershipId } = useParams()
    const navigate = useNavigate()
    useEffect(() => {
        async function loadMembership() {
            const response = await getMembershipById(membershipId)
            console.log(response)
            setMembership(response)
        }
        loadMembership()
    }, [membershipId])
    async function handleDeleteMembership() {
        await deleteMembership(membershipId)
        navigate('/memberships')
    }
  return (
    <div>
      <h1>Membership Details</h1>
      <p>role: {membership.role}</p>
    <p>contributionAmount: {membership.contributionAmount}</p>
    <p>frequency: {membership.frequency}</p>
        
    </div>
  )
}

export default MemberShipsDetails
