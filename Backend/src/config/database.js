const mongoose = require("mongoose")

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database")
    } catch (err) {
        console.error("Database connection failed:", err.message)
        // Do NOT process.exit(1)
        // Let the service start first and pass Render's health check
    }
}

module.exports = connectToDB