
import express from "express";

import { upload } from "../middleware/upload.js";

import {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
} from "../controllers/bookController.js";

const router = express.Router();

router.post("/create-book", upload.single("coverImage"), createBook);
router.get("/getAllbooks", getAllBooks);
router.get("/getSingle-books/:id", getBookById);
router.put("/update-books/:id", upload.single("coverImage"), updateBook);
router.delete("/delete-books/:id", deleteBook);

export default router;
