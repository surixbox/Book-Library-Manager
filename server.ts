import express from "express";
import dotenv from "dotenv";
import path from "path";
import connectDB from "./config/db.js";
import { fileURLToPath } from "url";
import bookRoutes from "./routes/book.routes.js";
import errorHandler from "./middleware/errorHandler.js";

dotenv.config();

const filename:string = fileURLToPath(import.meta.url);
const __dirname = path.dirname(filename);

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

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
