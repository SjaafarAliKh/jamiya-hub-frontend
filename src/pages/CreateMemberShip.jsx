import { useState , useEffect } from "react"
import { useNavigate } from "react-router"
import { createMembership } from "../services/MemberShipService"
import { useAuth } from "../context/AuthContext"
import { getAllUsers } from "../services/userService"
import { getJamiyas } from "../services/allJamiyaService"
function CreateMemberShip() {
  const [users, setUsers] = useState(null)
  const [jamiyas, setJamiyas] = useState(null)
  const [formData, setFormData] = useState({
    jamiya: '',
    user: '',
    payoutPosition: ''
  })
  const navigate = useNavigate()
  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
    
  }
   async function handleSubmit(event) {
      event.preventDefault()
      try{
      const response = await createMembership(formData)
      navigate('/memberships')

      }catch(err){
        console.log(err.response.data.message)
      }
    }
    async function loadData() {
      try{
        const usersResponse = await getAllUsers()
        const jamiyasResponse = await getJamiyas()
        console.log(usersResponse)
        setUsers(usersResponse)
        setJamiyas(jamiyasResponse)
      }
      catch (error) {
        console.error("Error loading data:", error)
      }
      
}
useEffect(()=>{
  loadData()
},[])


    return (
      <div>
        <h1>Create Membership</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="jamiya">Jamiya:</label>
          <select onChange={handleChange} name="jamiya" id="jamiya">
            {jamiyas ? jamiyas.map((jamiya) => (
              <option key={jamiya._id}
               value={jamiya._id}>
                {jamiya.name}
              </option>
            )) : null}
          </select>
          <label htmlFor="user">User:</label>
          <select onChange={handleChange} name="user" id="user">
            {users ? users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.fullName}
              </option>
            )) : null}
          </select>
          <label htmlFor="payoutPosition">Payout Position:</label>
          <input
            type="text"
            onChange={handleChange}
            name="payoutPosition"
            id="payoutPosition"
          />
          <button type="submit">Create Membership</button>
        </form>
      </div>
    )
  
}
export default CreateMemberShip
