import mongoose from "mongoose";

// Reuse one connection across requests (Vercel serverless reuses instances).
let connectionPromise = null;

export const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return mongoose.connection;
    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGODB_URI)
            .then((conn) => {
                console.log('Connected to database successfully');
                return conn;
            })
            .catch((error) => {
                connectionPromise = null; // allow a retry on the next request
                console.log('Not connected to database:', error.message);
                throw error;
            });
    }
    return connectionPromise;
}
