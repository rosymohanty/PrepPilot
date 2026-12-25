import { Navigate } from "react-router"
import { useAuth } from "../hooks/useAuth"

const PublicOnly = ({ children }) => {
    const { loading, user } = useAuth()
    if (loading) return <main><h1>Loading...</h1></main>
    if (user) return <Navigate to="/home" />
    return children
}

export default PublicOnly