import React from "react"
import { Link } from "react-router"
import "../style/landing.scss"
import { useAuth } from "../../auth/hooks/useAuth"

const FEATURES = [
    {
        title: "AI-Powered Analysis",
        desc: "Get a match score, technical questions, behavioral questions and skill gaps tailored to the job.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
        )
    },
    {
        title: "Day-wise Road Map",
        desc: "A personalized preparation plan that tells you exactly what to study each day.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
        )
    },
    {
        title: "Tailored Resume PDF",
        desc: "Download a clean, ATS-friendly resume tailored to the exact job description.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        )
    },
    {
        title: "Skill Gap Detection",
        desc: "Know exactly what you're missing and how critical each gap is — low, medium or high.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
        )
    }
]

const Landing = () => {
    const { user, loading } = useAuth()

    return (
        <div className="landing-page">
            <nav className="landing-nav">
                <div className="landing-nav__brand">
                    <span className="landing-nav__logo">Prep<span>Pilot</span></span>
                </div>
                <div className="landing-nav__actions">
                    {loading ? null : user ? (
                        <Link to="/home" className="landing-btn landing-btn--primary">
                            Go to Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link to="/login" className="landing-btn landing-btn--ghost">Login</Link>
                            <Link to="/register" className="landing-btn landing-btn--primary">Get Started</Link>
                        </>
                    )}
                </div>
            </nav>

            <main className="landing-hero">
                <div className="landing-hero__content">
                    <span className="landing-hero__tag">AI-Powered Interview Prep</span>
                    <h1>
                        Ace your next <span className="highlight">interview</span><br />
                        with a personalized plan
                    </h1>
                    <p>
                        Paste a job description, upload your resume, and get a full interview strategy in seconds —
                        questions, answers, skill gaps, and a day-by-day road map.
                    </p>
                    <div className="landing-hero__cta">
                        {user ? (
                            <Link to="/home" className="landing-btn landing-btn--primary landing-btn--lg">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link to="/register" className="landing-btn landing-btn--primary landing-btn--lg">
                                    Get Started Free
                                </Link>
                                <Link to="/login" className="landing-btn landing-btn--ghost landing-btn--lg">
                                    I already have an account
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </main>

            <section className="landing-features">
                <h2>Everything you need to prepare</h2>
                <div className="landing-features__grid">
                    {FEATURES.map((f, i) => (
                        <div key={i} className="feature-card">
                            <span className="feature-card__icon">{f.icon}</span>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="landing-footer">
                <span>© {new Date().getFullYear()} PrepPilot. All rights reserved.</span>
                <div className="landing-footer__links">
                    <a href="#">Privacy</a>
                    <a href="#">Terms</a>
                    <a href="#">Help</a>
                </div>
            </footer>
        </div>
    )
}

export default Landing