import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router"
import { createMembership, getAllMemberships } from "../services/MemberShipService"
import { useAuth } from "../context/AuthContext"
import { getAllUsers } from "../services/userService"
import { getJamiyas } from "../services/allJamiyaService"

function CreateMemberShip() {
  const { user, loading: authLoading } = useAuth()
  const navigate = useNavigate()

  const [users, setUsers] = useState([])
  const [jamiyas, setJamiyas] = useState([])
  const [memberships, setMemberships] = useState([])

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState(null)

  const [formData, setFormData] = useState({
    jamiya: '',
    user: '',
    payoutPosition: ''
  })

  // Load users, Jamiyas, and memberships
  async function loadData() {
    try {
      const [
        usersResponse,
        jamiyasResponse,
        membershipsResponse
      ] = await Promise.all([
        getAllUsers(),
        getJamiyas(),
        getAllMemberships()

      ])

      setUsers(usersResponse)
      setJamiyas(jamiyasResponse)
      setMemberships(membershipsResponse)
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Could not load the data."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])


  // Only show draft Jamiyas organized by the logged-in user
  const myDraftJamiyas = user
    ? jamiyas.filter((jamiya) => {
      const organizerId = jamiya.organizer?._id || jamiya.organizer

      return (
        String(organizerId) === String(user._id) &&
        jamiya.status === "draft"
      )
    })
    : []

  // Get active memberships for a specific Jamiya
  function activeMembersOf(jamiyaId) {
    return memberships.filter((membership) => {
      const membershipJamiyaId =
        membership.jamiya?._id || membership.jamiya

      return (
        String(membershipJamiyaId) === String(jamiyaId) &&
        membership.status === "active"
      )
    })
  }

  // Selected Jamiya information
  const selectedJamiya = myDraftJamiyas.find(
    (jamiya) => jamiya._id === formData.jamiya
  )

  const activeMembers = selectedJamiya
    ? activeMembersOf(selectedJamiya._id)
    : []

  const isFull = selectedJamiya
    ? activeMembers.length >= selectedJamiya.maxMembers
    : false

  // Exclude users who are already active members
  const memberIds = activeMembers.map((membership) =>
    String(membership.user?._id || membership.user)
  )

  const availableUsers = users.filter(
    (person) => !memberIds.includes(String(person._id))
  )

  // Find the first available payout position
  let suggestedPosition = ""

  if (selectedJamiya) {
    const takenPositions = activeMembers.map(
      (membership) => Number(membership.payoutPosition)
    )

    for (
      let position = 1;
      position <= selectedJamiya.maxMembers;
      position++
    ) {
      if (!takenPositions.includes(position)) {
        suggestedPosition = String(position)
        break
      }
    }
  }

  const payoutPosition =
    formData.payoutPosition !== ""
      ? formData.payoutPosition
      : suggestedPosition

  // Handle form changes
  function handleChange(event) {
    const { name, value } = event.target

    if (name === "jamiya") {
      setFormData({
        jamiya: value,
        user: "",
        payoutPosition: ""
      })

      setErrorMessage(null)
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  // Create membership
  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage(null)

    if (!formData.jamiya || !formData.user || !payoutPosition) {
      setErrorMessage("Please complete all fields.")
      return
    }

    if (isFull) {
      setErrorMessage("This Jamiya is already full.")
      return
    }

    if (
      Number(payoutPosition) < 1 ||
      Number(payoutPosition) > selectedJamiya.maxMembers
    ) {
      setErrorMessage("Please select a valid payout position.")
      return
    }

    setSubmitting(true)

    try {
      await createMembership({
        jamiya: formData.jamiya,
        user: formData.user,
        payoutPosition: Number(payoutPosition)
      })

      navigate("/memberships")
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
        "Could not create the membership."
      )
    } finally {
      setSubmitting(false)
    }
  }

  // Loading state
  if (loading || authLoading) {
    return <p>Loading...</p>
  }



  return (

    <div>
      <h1>Create Membership</h1>

      {errorMessage && (
        <p style={{ color: "red" }}>
          {errorMessage}
        </p>
      )}

      {myDraftJamiyas.length === 0 ? (
        <p>
          You need a draft Jamiya that you organize before you can add members.{" "}
          <Link to="/jamiyas/create">
            Create a Jamiya
          </Link>
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor="jamiya">
            Jamiya:
          </label>

          <select
            onChange={handleChange}
            value={formData.jamiya}
            name="jamiya"
            id="jamiya"
            required
          >
            <option value="">
              Select a Jamiya
            </option>

            {myDraftJamiyas.map((jamiya) => (
              <option
                key={jamiya._id}
                value={jamiya._id}
              >
                {jamiya.name} (
                {activeMembersOf(jamiya._id).length}/
                {jamiya.maxMembers} members)
              </option>
            ))}
          </select>

          <label htmlFor="user">
            User:
          </label>

          <select
            onChange={handleChange}
            value={formData.user}
            name="user"
            id="user"
            required
            disabled={
              !selectedJamiya ||
              isFull ||
              availableUsers.length === 0
            }
          >
            <option value="">
              Select a user
            </option>

            {availableUsers.length === 0 ? (
              <option value="" disabled>
                No available users to add
              </option>
            ) : (
              availableUsers.map((person) => (
                <option
                  key={person._id}
                  value={person._id}
                >
                  {person.fullName}
                </option>
              ))
            )}
          </select>

          <label htmlFor="payoutPosition">
            Payout Position:
          </label>

          <input
            type="number"
            min="1"
            max={
              selectedJamiya
                ? selectedJamiya.maxMembers
                : undefined
            }
            onChange={handleChange}
            value={payoutPosition}
            name="payoutPosition"
            id="payoutPosition"
            required
            disabled={!selectedJamiya || isFull}
          />

          {isFull && (
            <p style={{ color: "red" }}>
              This Jamiya is full.
            </p>
          )}

          {selectedJamiya &&
            !isFull &&
            availableUsers.length === 0 && (
              <p>
                All available users are already members of this Jamiya.
              </p>
            )}

          <button
            type="submit"
            disabled={
              submitting ||
              isFull ||
              !selectedJamiya ||
              availableUsers.length === 0
            }
          >
            {submitting ? "Creating..." : "Create Membership"}
          </button>
        </form>
      )}
    </div>
  )
}
export default CreateMemberShip
