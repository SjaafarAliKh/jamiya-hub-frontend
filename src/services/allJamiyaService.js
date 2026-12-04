import api from "./api";

export async function createJamiya(JamiyaBody) {
    const response = await api.post('/jamiyas', JamiyaBody)
    return response.data
}

export async function getJamiyas() {
    const response = await api.get('/jamiyas')
    return response.data
}

export async function getMyJamiyas() {
    const response = await api.get('/jamiyas/my')
    return response.data
}

export async function getJamiyaById(JamiyaId) {
    const response = await api.get(`/jamiyas/${JamiyaId}`)
    return response.data
}

export async function getJamiyaByInviteCode(code) {
    const response = await api.get(`/jamiyas/by-invite/${code}`)
    return response.data
}

export async function updateJamiya(JamiyaId, JamiyaBody) {
    const response = await api.put(`/jamiyas/${JamiyaId}`, JamiyaBody)
    return response.data
}

export async function deleteJamiya(JamiyaId) {
    const response = await api.delete(`/jamiyas/${JamiyaId}`)
    return response.data;
}
