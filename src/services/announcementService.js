import api from "./api";

export async function createAnnouncement(jamiyaId, announcementBody) {
    const response = await api.post(`/announcements/jamiyas/${jamiyaId}/announcements`, announcementBody)
    return response.data
}

export async function getAnnouncement(jamiyaId) {
    const response = await api.get(`/announcements/jamiyas/${jamiyaId}/announcements`)
    return response.data
}

export async function updateAnnouncement(jamiyaId, announcementId, announcementBody) {
    const response = await api.put(`/announcements/jamiyas/${jamiyaId}/announcements/${announcementId}`, announcementBody)
    return response.data
}

export async function deleteAnnouncement(jamiyaId, announcementId) {
    const response = await api.delete(`/announcements/jamiyas/${jamiyaId}/announcements/${announcementId}`)
    return response.data;
}
