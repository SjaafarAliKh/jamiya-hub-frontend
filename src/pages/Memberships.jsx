
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getAllMemberships } from "../services/membershipService";

function Memberships() {
    const [memberships, setMemberships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadMemberships() {
            try {
                const response = await getAllMemberships();

                const data = Array.isArray(response)
                    ? response
                    : response.memberships || [];

                setMemberships(data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load memberships."
                );
            } finally {
                setLoading(false);
            }
        }

        loadMemberships();
    }, []);

    if (loading) return <p>Loading memberships...</p>;
    if (error) return <p className="error">{error}</p>;

    return (
        <div className="page-container">
            <h1>My Memberships</h1>

            {memberships.length === 0 ? (
                <p>You don't have any memberships yet.</p>
            ) : (
                <div className="card-grid">
                    {memberships.map((membership) => (
                        <div className="card" key={membership._id}>
                            <h2>{membership.jamiya?.name || "Jamiya"}</h2>

                            <p>Role: {membership.role}</p>
                            <p>Status: {membership.status}</p>
                            <p>
                                Contribution: {membership.jamiya?.contributionAmount ?? "N/A"} BHD
                            </p>
                            <p>
                                Frequency: {membership.jamiya?.frequency ?? "N/A"}
                            </p>

                            <Link to={`/memberships/${membership._id}`}>
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Memberships;
