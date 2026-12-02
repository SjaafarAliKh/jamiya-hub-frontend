import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAllMemberships } from "../services/MemberShipService";

function MyJamiyas() {
    const [memberships, setMemberShips] = useState([])
    const [loading, setLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState("")


    async function loadMemberShips() {
        try {
            const response = await getAllMemberships()
            setMemberShips(response)

        } catch (err) {
            console.log(err);
            setErrorMessage(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load Jamiyas."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadMemberShips()
    }, [])


    if (loading) {
        return <p>Loading your Jamiyas...</p>;
    }

    if (errorMessage) {
        return <p>{errorMessage}</p>;
    }


    return (
        <div>
            <h1>My Jamiyas</h1>

            <p>
                Here you can view all Jamiyas you belong to.
            </p>

            {memberships.length > 0 ? (
                memberships.map((oneMemberShip) => {
                    const jamiya = oneMemberShip.jamiya;

                    if (!jamiya) {
                        return null;
                    }

                    return (
                        <div key={oneMemberShip._id}>
                            <h2>{jamiya.name}</h2>

                            <p>
                                Role: {
                                    oneMemberShip.role === "organizer"
                                        ? "Organizer"
                                        : "Member"
                                }
                            </p>

                            <p>
                                Status: {
                                    oneMemberShip.status === "active"
                                        ? "Active"
                                        : "Inactive"
                                }
                            </p>

                            <p>
                                Contribution Amount: {jamiya.contributionAmount}
                            </p>

                            <p>
                                Frequency: {jamiya.frequency}
                            </p>

                            <p>
                                Payout Position: {
                                    oneMemberShip.payoutPosition ?? "Not assigned"
                                }
                            </p>

                            <Link to={`/jamiyas/${jamiya._id}`}>
                                View Details
                            </Link>

                            {oneMemberShip.role === "organizer" &&
                                oneMemberShip.status === "active" ? (
                                <p>
                                    <Link to={`/jamiyas/${jamiya._id}/members`}>
                                        Manage Members
                                    </Link>
                                </p>
                            ) : null}

                            <hr />
                        </div>
                    );
                })
            ) : (
                <div>
                    <p>You have not joined any Jamiya yet.</p>
                    <Link to="/jamiyas">Explore Jamiyas</Link>
                </div>
            )}

            <Link to="/jamiyas">Explore All Jamiyas</Link>
        </div>
    )
}

export default MyJamiyas;
