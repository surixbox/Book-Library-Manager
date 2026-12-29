import express from "express";
import dotenv from "dotenv";
import path from "path";
import connectDB from "./config/db.js";
import bookRoutes from "./routes/book.routes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const rootDir = process.cwd();


const PORT: string | number = process.env.PORT || 5000;

const app = express();

app.use(express.static(path.join(rootDir, "public")))

app.use(express.static(path.join(rootDir, "dist", "public")));

app.use("/uploads", express.static(path.join(rootDir, "uploads")));

app.use(express.json());

app.use("/api/books", bookRoutes);

app.use(errorHandler);

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((err: unknown) => {
        console.log(err);
    });