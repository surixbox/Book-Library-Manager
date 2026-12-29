import mongoose from "mongoose";
import { Schema } from "mongoose";
import type { Document } from "mongoose";
export interface IMovie extends Document {
    title: string;
    author: string;
    description: string;
    coverImage: string;
}

const booksSchema = new Schema<IMovie>({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    coverImage: {
        type: String,
        required: true
    }
});

const Book = mongoose.model<IMovie>("Book", booksSchema);

export default Book;