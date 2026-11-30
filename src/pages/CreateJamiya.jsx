import { useState } from "react"
import { useNavigate } from "react-router"
import {createJamiya} from "../services/allJamiyaService"

function CreateJamiya() {
    const [formData , setFormData] = useState({
     name : '' ,
     description:'' ,
     contributionAmount :'' ,
     frequency : 'weekly' ,
     startDate: '' ,
     maxMembers : '' 
    })
    const navigate = useNavigate()
     function handleChange(event){
    setFormData({...formData, [event.target.name]:event.target.value})
  }
  async function handleSubmit(event){
    event.preventDefault()
const response = await createJamiya (formData)
    navigate('/jamiyas')

  }
  return (
    <div>
      <h1>Create jamiya</h1>
      <form onSubmit={handleSubmit}>
      <label htmlFor="name">name:</label>
      <input
       type="text" 
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        />
        <label htmlFor="description">description:</label>
        <input 
        type="text" 
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        />
        <label htmlFor="contributionAmount">contributionAmount:</label>
        <input 
        type="number" 
        id="contributionAmount"
        name="contributionAmount"
        value={formData.contributionAmount}
        onChange={handleChange}
        />
          <label htmlFor="frequency">frequency:</label>
        <select onChange={handleChange} name="frequency" id="frequency">
          <option value="weekly">weekly</option>
          <option value="monthly">monthly</option>
        </select>
        <label htmlFor="startDate">startDate:</label>
        <input 
        type="date" 
        id="startDate"
        name="startDate"
        value={formData.startDate}
        onChange={handleChange}
        />
          <label htmlFor="maxMembers">maxMembers:</label>
        <input 
        type="number" 
        id="maxMembers"
        name="maxMembers"
        value={formData.maxMembers}
        onChange={handleChange}
        />
     <button>create jamiya</button>
     </form>
    </div>
  )

}
export default CreateJamiya 

