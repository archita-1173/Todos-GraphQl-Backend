import mongoose from "mongoose";

export const connectDB = async () => {
    // UPDATED: Points to your local machine, creating a database named 'todos'
    const dbURI = "mongodb://127.0.0.1:27017/todos"; 

    try {
        console.log("🔄 Connecting to LOCAL MongoDB...");
        await mongoose.connect(dbURI);
        console.log("✅ Local MongoDB Connected Successfully! 🎉");
    } catch (error) {
        console.error("❌ Local MongoDB Connection Error:", error);
        process.exit(1);
    }
};