import { useParams, Link, useNavigate } from "react-router"
import { useState, useEffect } from "react"
import { getMembershipById, deleteMembership } from "../services/MemberShipService"
import { useAuth } from "../context/AuthContext"


function MemberShipsDetails() {
    const [membership, setMembership] = useState(null)
    const { membershipId } = useParams()
    const navigate = useNavigate()
    useEffect(() => {
        async function loadMembership() {
            const response = await getMembershipById(membershipId)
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
            {membership ? 
            <div>
            <p>jamiya: {membership.jamiya.name}</p>
            <p>role: {membership.role}</p>
            <p>contributionAmount: {membership.status}</p>
            <p>phone: {membership.phone}</p>
            <p>frequency: {membership.payoutPosition}</p>
            <p>status: {membership.status}</p> </div>: null}

        </div>
    )
}

export default MemberShipsDetails
