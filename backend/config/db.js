import mongoose from "mongoose"

export const connectDB = async () => {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://mhp:rohitjee55@cluster0.bsls3.mongodb.net/mhp';
    await mongoose.connect(mongoUri).then(() => console.log("DB Connected"));
}