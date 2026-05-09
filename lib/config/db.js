import mongoose from "mongoose";

const connectDB=async()=>{
    try {
        await mongoose.connect('mongodb+srv://ijjimadhu_db_user:ijjimadhu1234@cluster0.9uv5kpn.mongodb.net/blogDB');
        console.log("MongoDB connected");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
}

export default connectDB;