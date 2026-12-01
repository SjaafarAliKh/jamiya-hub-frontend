import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getAllMemberships } from "../services/MemberShipService"
function AllMemberShip() {
    const [memberships, setMemberShips] = useState([])
    async function loadMemberShips() {
        const response = await getAllMemberships()
        console.log(response)
        setMemberShips(response)
    }
    useEffect(() => {
        loadMemberShips()
    }, [])
    return (
        <div>
         <h1>all memberships</h1>
         {memberships.length > 0 ? memberships.map((oneMemberShip) => (
         <div key={oneMemberShip._id}>
             <h1>{oneMemberShip.user.fullName}</h1>
        <Link to={`/memberships/${oneMemberShip._id}`}> see more </Link>
         </div>
         )):null}
        </div>
    )
}

export default AllMemberShip
