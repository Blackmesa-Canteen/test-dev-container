import pool from '../db';
import { Book, CreateBookDto, UpdateBookDto } from '../models/book.model';

export class BookService {
    async getAllBooks(): Promise<Book[]> {
        const result = await pool.query('SELECT * FROM books ORDER BY id');
        return result.rows;
    }

    async getBookById(id: number): Promise<Book | null> {
        const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
        return result.rows[0] || null;
    }

    async createBook(bookData: CreateBookDto): Promise<Book> {
        const { name, author } = bookData;
        const result = await pool.query(
            'INSERT INTO books (name, author) VALUES ($1, $2) RETURNING *',
            [name, author]
        );
        return result.rows[0];
    }

    async updateBook(id: number, bookData: UpdateBookDto): Promise<Book | null> {
        const { name, author } = bookData;

        // Build dynamic update query
        const updates: string[] = [];
        const values: any[] = [];
        let paramIndex = 1;

        if (name !== undefined) {
            updates.push(`name = $${paramIndex++}`);
            values.push(name);
        }
        if (author !== undefined) {
            updates.push(`author = $${paramIndex++}`);
            values.push(author);
        }

        if (updates.length === 0) {
            return this.getBookById(id);
        }

        values.push(id);
        const query = `UPDATE books SET ${updates.join(', ')} WHERE id = $${paramIndex} RETURNING *`;

        const result = await pool.query(query, values);
        return result.rows[0] || null;
    }

    async deleteBook(id: number): Promise<boolean> {
        const result = await pool.query('DELETE FROM books WHERE id = $1', [id]);
        return (result.rowCount ?? 0) > 0;
    }
}