import { useState, useEffect , useNavigate } from "react"
import { Link } from "react-router"
import { getAllMemberships , deleteMembership } from "../services/MemberShipService"
import { useAuth } from "../context/AuthContext"
function AllMemberShip() {
    const [memberships, setMemberShips] = useState([null])
    const { membershipId } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()
    async function loadMemberShips() {
        const response = await getAllMemberships()
        console.log(response)
        setMemberShips(response)
    }
    useEffect(() => {
        loadMemberShips()
    }, [])


    async function handleDeleteMembership() {
    await deleteMembership(membershipId)
    navigate('/memberships')
  }
    return (
        <div>
         <h1>all memberships</h1>
         <Link to={`/memberships/create`}>Add Membership</Link>
         {memberships.length > 0 ? memberships.map((oneMemberShip) => (
         <div key={oneMemberShip._id}>
             <h1>{oneMemberShip.user.fullName}</h1>
         <Link to={`/memberships/${oneMemberShip._id}`}>see more</Link>
          <Link to={`/memberships/${oneMemberShip._id}/edit`}>Edit</Link>
        <Link to={`/memberships/${oneMemberShip._id}`}> see more </Link>
            <button onClick={handleDeleteMembership}>Delete</button>
         </div>
         )):null}
        </div>
    )
}

export default AllMemberShip
