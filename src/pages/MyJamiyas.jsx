import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getMyJamiyas } from "../services/allJamiyaService";

function MyJamiyas() {
    const [jamiyas, setJamiyas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    async function loadJamiya() {
        try {
            setLoading(true);
            setError("");

            const response = await getMyJamiyas();
            setJamiyas(response);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load your jamiyas."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadJamiya();
    }, []);

    if (loading) {
        return <p>Loading your jamiyas...</p>;
    }

    return (
        <div>
            <h1>My Jamiyas</h1>

            {error && <p>{error}</p>}

            {jamiyas.length === 0 ? (
                <p>You are not a member of any jamiya yet.</p>
            ) : (
                jamiyas.map((oneJamiya) => (
                    <div key={oneJamiya._id}>
                        <h2>{oneJamiya.name}</h2>

                        <p>
                            Status: {oneJamiya.status}
                        </p>

                        <p>
                            Contribution: {oneJamiya.contributionAmount} BHD
                        </p>

                        <p>
                            Frequency: {oneJamiya.frequency}
                        </p>

                        <Link to={`/jamiyas/${oneJamiya._id}`}>
                            See Details
                        </Link>
                    </div>
                ))
            )}

            <br />

            <Link to="/jamiyas">
                Browse All Jamiyas
            </Link>
        </div>
    );
}

export default MyJamiyas;