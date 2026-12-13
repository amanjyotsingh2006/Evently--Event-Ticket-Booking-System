
import mongoose from "mongoose";

let connectionPromise = null;

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState === 1) {
            return mongoose.connection;
        }

        if (!process.env.MONGO_DB_URL) {
            throw new Error("MONGO_DB_URL is missing in environment variables");
        }

        if (!connectionPromise) {
            connectionPromise = mongoose.connect(
                process.env.MONGO_DB_URL,
                {
                    serverSelectionTimeoutMS: 10000,
                }
            );
        }

        const connection = await connectionPromise;

        console.log(`MongoDB Connected: ${connection.connection.host}`);

        return connection.connection;

    } catch (error) {
        connectionPromise = null;
        console.error("MongoDB Connection Error:", error.message);
        throw error;
    }
};

export default connectDB;
