import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.PROD ? "" : "http://localhost:3000",
    withCredentials: true,
    timeout: 15000 // 15s — prevents infinite "Loading..." on cold starts / dead backend
})

export async function register({ username, email, password }) {
    const response = await api.post("/api/auth/register", { username, email, password })
    return response.data
}

export async function login({ email, password }) {
    const response = await api.post("/api/auth/login", { email, password })
    return response.data
}

export async function logout() {
    // ✅ matches backend: POST /api/auth/logout (auth middleware required)
    const response = await api.post("/api/auth/logout")
    return response.data
}

export async function getMe() {
    const response = await api.get("/api/auth/get-me")
    return response.data
}