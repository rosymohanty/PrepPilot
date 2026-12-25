const mongoose = require("mongoose")

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Database")
    } catch (err) {
        console.error("Database connection failed:", err.message)
        process.exit(1) // fail fast — don't run server without DB
    }
}

module.exports = connectToDB