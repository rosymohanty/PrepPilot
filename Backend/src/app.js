const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json({ limit: "5mb" }))
app.use(cookieParser())

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean)

app.use(cors({
    origin: (origin, cb) => {
        if (!origin || allowedOrigins.includes(origin)) return cb(null, true)
        return cb(null, false) // silently block instead of throwing 500
    },
    credentials: true
}))

const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

// global error handler (multer errors, etc.)
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err)
    if (res.headersSent) return next(err)
    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    })
})

module.exports = app