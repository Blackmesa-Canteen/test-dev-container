import { Router, Request, Response } from 'express';
import { BookService } from '../services/book.service';

const router = Router();
const bookService = new BookService();

// GET /api/books - Get all books
router.get('/', async (req: Request, res: Response) => {
    try {
        const books = await bookService.getAllBooks();
        res.json(books);
    } catch (error) {
        console.error('Error fetching books:', error);
        res.status(500).json({ error: 'Failed to fetch books' });
    }
});

// GET /api/books/:id - Get a book by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid book ID' });
        }

        const book = await bookService.getBookById(id);
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        console.error('Error fetching book:', error);
        res.status(500).json({ error: 'Failed to fetch book' });
    }
});

// POST /api/books - Create a new book
router.post('/', async (req: Request, res: Response) => {
    try {
        const { name, author } = req.body;

        if (!name || !author) {
            return res.status(400).json({ error: 'Name and author are required' });
        }

        const book = await bookService.createBook({ name, author });
        res.status(201).json(book);
    } catch (error) {
        console.error('Error creating book:', error);
        res.status(500).json({ error: 'Failed to create book' });
    }
});

// PUT /api/books/:id - Update a book
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid book ID' });
        }

        const { name, author } = req.body;

        if (!name && !author) {
            return res.status(400).json({ error: 'At least one field (name or author) is required' });
        }

        const book = await bookService.updateBook(id, { name, author });
        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json(book);
    } catch (error) {
        console.error('Error updating book:', error);
        res.status(500).json({ error: 'Failed to update book' });
    }
});

// DELETE /api/books/:id - Delete a book
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'Invalid book ID' });
        }

        const deleted = await bookService.deleteBook(id);
        if (!deleted) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.status(204).send();
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({ error: 'Failed to delete book' });
    }
});

export default router;