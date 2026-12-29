import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    try {
        const dbUrl: string = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/book_library";

        await mongoose.connect(dbUrl);

        console.log("database is workingg!!");
    } catch (error: unknown) {
        console.log(error);
        process.exit(1);
    }
};

export default connectDB;

