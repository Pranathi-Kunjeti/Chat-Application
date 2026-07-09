import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        const {MONGO_URL} = process.env;
        if (!MONGO_URL) 
            throw new Error("MONGO_URL is not defined in environment variables");
        const conn = await mongoose.connect(MONGO_URL)
        console.log("MongoDB Connected:", conn.connection.host)
    } catch (error) {
        console.error("Error connection to MongoDB:", error)
        process.exit(1)
    }
}
export default connectDB