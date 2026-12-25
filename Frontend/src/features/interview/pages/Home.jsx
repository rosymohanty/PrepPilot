import React, { useState, useRef, useEffect, useCallback } from "react"
import "../style/home.scss"
import { useInterview } from "../hooks/useInterview.js"
import { useNavigate } from "react-router"
import { useAuth } from "../../auth/hooks/useAuth"

const Home = () => {
    const { loading, generateReport, reports, getReports } = useInterview()
    const { user, handleLogout } = useAuth()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [dragActive, setDragActive] = useState(false)
    const [resumeFile, setResumeFile] = useState(null) // ✅ keep File in state
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [scoreFilter, setScoreFilter] = useState("all")
    const resumeInputRef = useRef()
    const navigate = useNavigate()

    useEffect(() => {
        getReports()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onFileChange = (e) => {
        const file = e.target.files?.[0] || null
        setResumeFile(file)
    }

    const handleGenerateReport = async () => {
        setError("")
        if (!jobDescription.trim()) {
            setError("Please paste a job description.")
            return
        }
        if (!resumeFile && !selfDescription.trim()) {
            setError("Please provide a resume or a self-description.")
            return
        }
        const result = await generateReport({ jobDescription, selfDescription, resumeFile })
        if (result?.success && result.report?._id) {
            navigate(`/interview/${result.report._id}`)
        } else {
            setError(result?.message || "Failed to generate report")
        }
    }

    const onDrop = (e) => {
        e.preventDefault()
        setDragActive(false)
        const file = e.dataTransfer.files?.[0]
        if (file) {
            if (file.type !== "application/pdf") {
                setError("Only PDF files are allowed.")
                return
            }
            setResumeFile(file)
        }
    }

    const onLogout = async () => {
        const result = await handleLogout()
        if (result?.success) navigate("/")
    }

    const stats = {
        total: reports.length,
        avgScore: reports.length
            ? Math.round(reports.reduce((s, r) => s + (r.matchScore || 0), 0) / reports.length)
            : 0,
        bestScore: reports.length
            ? Math.max(...reports.map(r => r.matchScore || 0))
            : 0
    }

    const filteredReports = reports.filter(r => {
        const matchesSearch = !search || (r.title || "").toLowerCase().includes(search.toLowerCase())
        const s = r.matchScore || 0
        const matchesScore =
            scoreFilter === "all" ? true :
            scoreFilter === "high" ? s >= 80 :
            scoreFilter === "mid" ? s >= 60 && s < 80 :
            s < 60
        return matchesSearch && matchesScore
    })

    if (loading) {
        return (
            <div className="home-page">
                <header className="page-header">
                    <h1>Create Your Custom <span className="highlight">Interview Plan</span></h1>
                    <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
                </header>
                <div className="interview-card">
                    <div className="interview-card__body">
                        <div className="panel">
                            <div className="skeleton skeleton--title" />
                            <div className="skeleton skeleton--textarea" />
                        </div>
                        <div className="panel-divider" />
                        <div className="panel">
                            <div className="skeleton skeleton--title" />
                            <div className="skeleton skeleton--dropzone" />
                            <div className="skeleton skeleton--textarea" />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="home-page">
            <header className="page-header page-header--with-user">
                <div className="page-header__content">
                    <h1>Create Your Custom <span className="highlight">Interview Plan</span></h1>
                    <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
                </div>
                <div className="user-menu">
                    <div className="user-menu__avatar">
                        {user?.username?.[0]?.toUpperCase() || "U"}
                    </div>
                    <span className="user-menu__name">{user?.username || "User"}</span>
                    <button className="logout-btn" onClick={onLogout}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        Logout
                    </button>
                </div>
            </header>

            {reports.length > 0 && (
                <section className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-card__value">{stats.total}</span>
                        <span className="stat-card__label">Total Plans</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__value">{stats.avgScore}%</span>
                        <span className="stat-card__label">Avg Match Score</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__value">{stats.bestScore}%</span>
                        <span className="stat-card__label">Best Score</span>
                    </div>
                </section>
            )}

            <div className="interview-card">
                <div className="interview-card__body">
                    {/* Left Panel */}
                    <div className="panel panel--left">
                        <div className="panel__header">
                            <span className="panel__icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                            </span>
                            <h2>Target Job Description</h2>
                            <span className="badge badge--required">Required</span>
                        </div>

                        <div className="sample-chips">
                            {[
                                { label: "MERN Stack", text: "Senior MERN Stack Developer with 3+ years experience in React, Node.js, MongoDB, Express. Must know TypeScript, REST APIs, and cloud deployment." },
                                { label: "Frontend Eng", text: "Frontend Engineer proficient in React, TypeScript, CSS-in-JS, and modern build tools. Experience with design systems and accessibility." },
                                { label: "Backend Eng", text: "Backend Engineer with strong Node.js, PostgreSQL, Redis, and AWS experience. Familiar with microservices and CI/CD pipelines." }
                            ].map((s, i) => (
                                <button key={i} className="sample-chip" onClick={() => setJobDescription(s.text)}>
                                    {s.label}
                                </button>
                            ))}
                        </div>

                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="panel__textarea"
                            placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
                            maxLength={5000}
                        />
                        <div className="char-counter">{jobDescription.length} / 5000 chars</div>
                    </div>

                    <div className="panel-divider" />

                    {/* Right Panel */}
                    <div className="panel panel--right">
                        <div className="panel__header">
                            <span className="panel__icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                            </span>
                            <h2>Your Profile</h2>
                        </div>

                        <div className="upload-section">
                            <label className="section-label">
                                Upload Resume
                                <span className="badge badge--best">Best Results</span>
                            </label>
                            <label
                                className={`dropzone ${dragActive ? "dropzone--active" : ""}`}
                                htmlFor="resume"
                                onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
                                onDragLeave={() => setDragActive(false)}
                                onDrop={onDrop}
                            >
                                <span className="dropzone__icon">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" /><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" /></svg>
                                </span>
                                <p className="dropzone__title">
                                    {resumeFile ? resumeFile.name : "Click to upload or drag & drop"}
                                </p>
                                <p className="dropzone__subtitle">PDF only (Max 3MB)</p>
                                <input
                                    ref={resumeInputRef}
                                    hidden
                                    type="file"
                                    id="resume"
                                    name="resume"
                                    accept=".pdf,application/pdf"
                                    onChange={onFileChange}
                                />
                            </label>
                        </div>

                        <div className="or-divider"><span>OR</span></div>

                        <div className="self-description">
                            <label className="section-label" htmlFor="selfDescription">Quick Self-Description</label>
                            <textarea
                                value={selfDescription}
                                onChange={(e) => setSelfDescription(e.target.value)}
                                id="selfDescription"
                                name="selfDescription"
                                className="panel__textarea panel__textarea--short"
                                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
                            />
                        </div>

                        <div className="info-box">
                            <span className="info-box__icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" stroke="#1a1f27" strokeWidth="2" /><line x1="12" y1="16" x2="12.01" y2="16" stroke="#1a1f27" strokeWidth="2" /></svg>
                            </span>
                            <p>Either a <strong>Resume</strong> or a <strong>Self Description</strong> is required to generate a personalized plan.</p>
                        </div>
                    </div>
                </div>

                {error && <p className="form-error" style={{ color: "#ff2d78", padding: "0 2rem" }}>{error}</p>}

                <div className="interview-card__footer">
                    <span className="footer-info">AI-Powered Strategy Generation &bull; Approx 30s</span>
                    <button onClick={handleGenerateReport} className="generate-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {reports.length > 0 && (
                <section className="recent-reports">
                    <div className="recent-reports__header">
                        <h2>My Recent Interview Plans</h2>
                        <div className="recent-reports__controls">
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search by title..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <div className="filter-pills">
                                {["all", "high", "mid", "low"].map(f => (
                                    <button
                                        key={f}
                                        className={`filter-pill ${scoreFilter === f ? "filter-pill--active" : ""}`}
                                        onClick={() => setScoreFilter(f)}
                                    >
                                        {f === "all" ? "All" : f === "high" ? "80%+" : f === "mid" ? "60–79%" : "<60%"}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {filteredReports.length === 0 ? (
                        <p className="no-results">No reports match your search.</p>
                    ) : (
                        <ul className="reports-list">
                            {filteredReports.map(report => {
                                const score = report.matchScore ?? 0
                                return (
                                    <li key={report._id} className="report-item" onClick={() => navigate(`/interview/${report._id}`)}>
                                        <div className="report-item__top">
                                            <h3>{report.title || "Untitled Position"}</h3>
                                            <span className={`match-badge ${score >= 80 ? "match-badge--high" : score >= 60 ? "match-badge--mid" : "match-badge--low"}`}>
                                                {score}%
                                            </span>
                                        </div>
                                        <p className="report-meta">
                                            Generated on {new Date(report.createdAt).toLocaleDateString()}
                                        </p>
                                    </li>
                                )
                            })}
                        </ul>
                    )}
                </section>
            )}

            <footer className="page-footer">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Help Center</a>
                <button className="logout-btn" onClick={onLogout}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Logout
                </button>
            </footer>
        </div>
    )
}

export default Home