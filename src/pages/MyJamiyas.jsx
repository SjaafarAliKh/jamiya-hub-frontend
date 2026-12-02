import { useParams, Link, useNavigate } from "react-router";
import { useState, useEffect } from "react";

import { getJamiyaById, deleteJamiya } from "../services/allJamiyaService";
import { createJoinRequest } from "../services/JoinRequestService";
import { useAuth } from "../context/AuthContext";


function JamiyaDetails() {
    const [jamiya, setJamiya] = useState(null);
    const [requestLoading, setRequestLoading] = useState(false);
    const [requestMessage, setRequestMessage] = useState("");
    const [requestError, setRequestError] = useState("");

    const { jamiyaId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    
    async function loadJamiya() {
        const response = await getJamiyaById(jamiyaId);
        setJamiya(response);
    }

    useEffect(() => {
        loadJamiya();
    }, [jamiyaId]);

    async function handleDeleteJamiya() {
        await deleteJamiya(jamiyaId);
        navigate("/jamiyas");
    }

    async function handleJoinRequest() {
        try {
            setRequestLoading(true);
            setRequestMessage("");
            setRequestError("");

            await createJoinRequest(jamiyaId);

            setRequestMessage("Join request submitted successfully.");
        } catch (error) {
            setRequestError(
                error.response?.data?.message || "Failed to submit join request."
            );
        } finally {
            setRequestLoading(false);
        }
    }

    return (
        <div>
            <h1>Jamiya Details</h1>

            {jamiya ? (
                <>
                    <p>description: {jamiya.description}</p>
                    <p>contributionAmount: {jamiya.contributionAmount}</p>
                    <p>frequency: {jamiya.frequency}</p>
                    <p>startDate: {jamiya.startDate}</p>
                    <p>maxMembers: {jamiya.maxMembers}</p>
                    <p>status: {jamiya.status}</p>
                    <p>by organizer: {jamiya.organizer.fullName}</p>

                    <div>
                        <Link to={`/jamiyas/${jamiyaId}/announcements`}>
                            Announcements
                        </Link>

                        <Link to="/memberships">Memberships</Link>

                        {user && user._id === jamiya.organizer._id ? (
                            <>
                                <Link to={`/jamiyas/${jamiyaId}/edit`}>
                                    Edit Jamiya
                                </Link>

                                <Link to={`/jamiyas/${jamiyaId}/members`}>
                                    Manage Members
                                </Link>

                                <button onClick={handleDeleteJamiya}>
                                    Delete Jamiya
                                </button>
                            </>
                        ) : (
                            user && jamiya.status === "draft" && (
                                <button
                                    onClick={handleJoinRequest}
                                    disabled={requestLoading}
                                >
                                    {requestLoading ? "Submitting..." : "Request to Join"}
                                </button>
                            )
                        )}

                        <Link to="/jamiyas">Back to Jamiyas</Link>
                    </div>

                    {requestMessage && <p>{requestMessage}</p>}
                    {requestError && <p>{requestError}</p>}
                </>
            ) : (
                <p>Loading jamiya details...</p>
            )}
        </div>
    );
}

export default JamiyaDetails;
