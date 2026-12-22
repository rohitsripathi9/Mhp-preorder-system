import mongoose from "mongoose"
import { seedFoodsIfEmpty } from "./seedFood.js";

export const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://mhp:rohitjee55@cluster0.bsls3.mongodb.net/mhp';
    try {
        await mongoose.connect(mongoUri);
        console.log("DB Connected");
        await seedFoodsIfEmpty();
    } catch (error) {
        console.error("DB Connection Error:", error.message);
    }
}