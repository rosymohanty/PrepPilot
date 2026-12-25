import { RouterProvider } from "react-router"
import { router } from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"
import { useAuth } from "./features/auth/hooks/useAuth"
import { useInterview } from "./features/interview/hooks/useInterview"

function DebugBar() {
    const { user, loading: authLoading } = useAuth()
    const { loading: interviewLoading } = useInterview()
    return (
        <div style={{
            position: "fixed", bottom: 0, left: 0, right: 0,
            background: "#000", color: "#0f0",
            padding: "6px 12px", fontSize: 12,
            fontFamily: "monospace", zIndex: 99999,
            display: "flex", gap: 20
        }}>
            <span>authLoading: {String(authLoading)}</span>
            <span>user: {user?.username ?? "null"}</span>
            <span>interviewLoading: {String(interviewLoading)}</span>
        </div>
    )
}

function App() {
    return (
        <AuthProvider>
            <InterviewProvider>
                <RouterProvider router={router} />
                <DebugBar />
            </InterviewProvider>
        </AuthProvider>
    )
}

export default App