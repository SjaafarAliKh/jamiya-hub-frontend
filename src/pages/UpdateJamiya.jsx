import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getJamiyaById, updateJamiya  } from "../services/allJamiyaService";

function UpdateJamiya() {
   const [formData , setFormData] = useState({
        name : '' ,
        description:'' ,
        contributionAmount :'' ,
        frequency : 'weekly' ,
        startDate: '' ,
        maxMembers : '' 
       })
    const navigate = useNavigate()
    const { jamiyaId } = useParams();

    async function loadJamiya() {
        const response = await getJamiyaById(jamiyaId);
        console.log(response)
        setFormData(response);
    }
    useEffect(() => {
        loadJamiya();
    }, []);

    function handleChange(event) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }
     async function handleSubmit(event) {
    event.preventDefault();

    const response = await updateJamiya(jamiyaId,formData);
    navigate("/jamiyas");
  }

  return (
    <div>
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
        <label htmlFor="contributionAmount">contribution amount:</label>
        <input
          type="number"
          id="contributionAmount"
          name="contributionAmount"
          value={formData.contributionAmount}
          onChange={handleChange}
        />
        <label htmlFor="frequency">frequency:</label>
        <select
          id="frequency"
          name="frequency"
          value={formData.frequency}
          onChange={handleChange}
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <label htmlFor="startDate">start date:</label>
        <input
          type="date"
          id="startDate"
          name="startDate"
          value={formData.startDate.slice(0,10)}
          onChange={handleChange}
        />
        <label htmlFor="maxMembers">max members:</label>
        <input
          type="number"
          id="maxMembers"
          name="maxMembers"
          value={formData.maxMembers}
          onChange={handleChange}
        />
        <button type="submit">Update Jamiya</button>
      </form>
    </div>
  )
}

export default UpdateJamiya
