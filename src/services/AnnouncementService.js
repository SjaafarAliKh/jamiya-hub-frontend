import api from "./api";

export async function createAnnouncement(announcementBody){
    const response = await api.post('/jamiyas/:jamiyaId/announcements' , announcementBody)
    return response.data
}

export async function getAnnouncement (announcementBody){
    const response = await api.get('/jamiyas/:jamiyaId/announcements' , announcementBody)
    return response.data 
}


 export async function updateAnnouncement (announcementId , announcementBody ){
    const response = await api.put(`/jamiyas/:jamiyaId/announcements/${announcementId}` , announcementBody)
    return response.data
}

export async function deleteAnnouncement (announcementId) {
    const response = await api.delete(`/jamiyas/:jamiyaId/announcements/${announcementId}`)
}       

