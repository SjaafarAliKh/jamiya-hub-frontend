import { useState, useEffect } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { getAllMemberships , deleteMembership } from "../services/MemberShipService"
import { useAuth } from "../context/AuthContext"
function AllMemberShip() {
    const [memberships, setMemberShips] = useState([])
    const { membershipId } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()
    async function loadMemberShips() {
        try{
        const response = await getAllMemberships()
        console.log(response)
        setMemberShips(response)

        }catch(err){
            console.log(err.response.data.message)
        }
    }
    useEffect(() => {
        loadMemberShips()
    }, [])


    async function handleDeleteMembership(membershipId) {
        try{
        await deleteMembership(membershipId)
        loadMemberShips()
        }catch(err){
            console.log(err.response.data.message)
        }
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
            <button onClick={()=>{handleDeleteMembership(oneMemberShip._id)}}>set inactive</button>
         </div>
         )):null}
        </div>
    )
}

export default AllMemberShip
