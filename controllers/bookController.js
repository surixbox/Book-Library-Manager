import Book from "./../models/Book.schema.js";

export const createBook = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Cover image is required" });
        }
        const bookData = { ...req.body, coverImage: req.file.path };
        const newBook = await Book.create(bookData);
        res.status(201).json({ success: true, message: "Book created successfully", newBook });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};

export const getAllBooks = async (req, res) => {
    try {
        const allBooks = await Book.find()
        res.status(200).json({ success: true, message: "books fetched sucussfully", allBooks })
    } catch (error) {
        res.status(500).json({ success: false, message: "internal server error" })
    }
}


export const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
        if (!book) {
            return res.status(404).json({ success: false, message: "book is not found" })
        }
        res.status(200).json({ success: true, message: "Book fetched successfully", book })
    } catch (error) {
        res.status(500).json({ success: false, message: "internal server error" })
    }
}

export const updateBook = async (req, res) => {
    try {
        const bookData = { ...req.body };

        if (req.file) {
            bookData.coverImage = req.file.path;
        }

        const updatedBook = await Book.findByIdAndUpdate(req.params.id, bookData, { new: true, runValidators: true });

        if (!updatedBook) {
            return res.status(404).json({ success: false, message: "book not found" });
        }

        res.status(200).json({ success: true, message: "book updated successfully", updatedBook });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "internal server error" });
    }
};


export const deleteBook = async (req, res) => {
    try {
        const deleteBook = await Book.findByIdAndDelete(req.params.id)

        if (!deleteBook) {
            return res.status(404).json({ success: false, message: "book not found" })
        }

        res.status(200).json({ success: true, message: "book deleted succussfully", deleteBook })
    } catch (error) {
        res.status(500).json({ success: false, message: "internal server error" })
    }
}
