const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        // Do not exit the process so the server can start for development
        // Developers should start MongoDB or provide a valid MONGO_URI.
    }
};

module.exports = connectDB;