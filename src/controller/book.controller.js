import Book from "../schema/book.model.js";

export const createBook = async (req, res) => {
    try {
        const newBook = await Book.create(req.body);
        res.status(201).json(newBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const getBooks = async (req, res) => {
    const books = await Book.find();
    res.json(books);
};

export const getBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book)
            return res.status(404).json({ message: "Kitob topilmadi" });

        res.json(book);
    } catch {
        res.status(400).json({ message: "ID xato" });
    }
};

export const updateBook = async (req, res) => {
    try {
        const updated = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updated)
            return res.status(404).json({ message: "Kitob topilmadi" });

        res.json(updated);
    } catch {
        res.status(400).json({ message: "ID xato" });
    }
};

export const deleteBook = async (req, res) => {
    try {
        const deleted = await Book.findByIdAndDelete(req.params.id);
        if (!deleted)
            return res.status(404).json({ message: "Kitob topilmadi" });

        res.json({ message: "Kitob o'chirildi" });
    } catch {
        res.status(400).json({ message: "ID xato" });
    }
};
