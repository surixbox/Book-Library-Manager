import Book from "../models/Book.schema.js";
import type { IMovie } from "../models/Book.schema.js";
import type { Request, Response } from "express";

type BookData = Pick<IMovie, "title" | "author" | "description" | "coverImage">;

export const createBook = async (req: Request <{}, unknown, BookData>, res: Response): Promise<Response> => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Cover image is required" });
        }

        const bookData = { ...req.body, coverImage: req.file.path };
        const newBook = new Book(bookData);

        await newBook.save();

        return res.status(201).json({ success: true, message: "Book created successfully", newBook });
    } catch (error: unknown) {
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export const getAllBooks = async (req: Request, res: Response): Promise<Response> => {
    try {
        const allBooks = await Book.find();

        return res.status(200).json({ success: true, message: "books fetched successfully", allBooks });
    } catch (error: unknown) {
        return res.status(500).json({ success: false, message: "internal server error" });
    }
};

export const getBookById = async (req: Request<{ id: string }>, res: Response): Promise<Response> => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({ success: false, message: "book is not found" });
        }

        return res.status(200).json({ success: true, message: "Book fetched successfully", book });
    } catch (error: unknown) {
        return res.status(500).json({ success: false, message: "internal server error" });
    }
};

export const updateBook = async (req: Request<{ id: string }, unknown, Partial<BookData>>, res: Response): Promise<Response> => {
    try {
        const bookData: Partial<BookData> = { ...req.body };

        if (req.file) {
            bookData.coverImage = req.file.path;
        }

        console.log("Updating ID:", req.params.id);

        const updatedBook = await Book.findByIdAndUpdate(req.params.id,bookData,{ returnDocument: "after", runValidators: true });

        console.log("Updated Result:", updatedBook);

        if (!updatedBook) {
            return res.status(404).json({ success: false, message: "book not found" });
        }

        return res.status(200).json({ success: true, message: "book updated successfully", updatedBook });
    } catch (error: unknown) {
        console.error(error);
        return res.status(500).json({ success: false, message: "internal server error" });
    }
};

export const deleteBook = async (req: Request<{ id: string }>, res: Response): Promise<Response> => {
    try {
        const deleteBook = await Book.findByIdAndDelete(req.params.id);

        if (!deleteBook) {
            return res.status(404).json({ success: false, message: "book not found" });
        }

        return res.status(200).json({ success: true, message: "book deleted successfully", deleteBook });
    } catch (error: unknown) {
        return res.status(500).json({ success: false, message: "internal server error" });
    }
};