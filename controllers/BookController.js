import BookModel from "../models/BookModel.js";

class BookController {

    static async getAll(req, res) {
        try {

            const userId = req.user_id;

            const books = await BookModel.getAll(userId);

            return res.status(200).json({
                success: true,
                message: "Books retrieved",
                data: books
            });

        } catch (err) {

            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });

        }
    }



    static async getBook(req, res) {
        try {

            const bookId = req.params.book_id;

            const book = await BookModel.getBook(bookId);

            if (!book) {
                return res.status(404).json({
                    success: false,
                    message: "Book not found",
                    data: null
                });
            }


            if (book.user_id !== req.user_id) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden",
                    data: null
                });
            }

            return res.status(200).json({
                success: true,
                message: "Book retrieved",
                data: book
            });

        } catch (err) {

            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });

        }
    }



    static async createBook(req, res) {
        try {

            const userId = req.user_id;
            const { name, genre } = req.body;

            if (!name || !genre) {
                return res.status(400).json({
                    success: false,
                    message: "Missing required fields",
                    data: null
                });
            }

            const book = await BookModel.createBook(userId, { name, genre });

            return res.status(201).json({
                success: true,
                message: "Book created",
                data: book
            });

        } catch (err) {

            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });

        }
    }



    static async updateBook(req, res) {
        try {

            const bookId = req.params.book_id;

            const book = await BookModel.getBook(bookId);

            if (!book) {
                return res.status(404).json({
                    success: false,
                    message: "Book not found",
                    data: null
                });
            }

            if (book.user_id !== req.user_id) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden",
                    data: null
                });
            }

            const updated = await BookModel.updateBook(bookId, req.body);

            if (!updated) {
                return res.status(400).json({
                    success: false,
                    message: "No valid fields to update",
                    data: null
                });
            }

            return res.status(200).json({
                success: true,
                message: "Book updated",
                data: updated
            });

        } catch (err) {

            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });

        }
    }



    static async deleteBook(req, res) {
        try {

            const bookId = req.params.id;

            const book = await BookModel.getBook(bookId);

            if (!book) {
                return res.status(404).json({
                    success: false,
                    message: "Book not found",
                    data: null
                });
            }

            if (book.user_id !== req.user_id) {
                return res.status(403).json({
                    success: false,
                    message: "Forbidden",
                    data: null
                });
            }

            await BookModel.deleteBook(bookId);

            return res.status(204).send();

        } catch (err) {

            return res.status(500).json({
                success: false,
                message: err.message,
                data: null
            });

        }
    }

}

export default BookController;
