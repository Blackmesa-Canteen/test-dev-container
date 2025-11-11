-- Create books table
CREATE TABLE IF NOT EXISTS books (
                                     id SERIAL PRIMARY KEY,
                                     name VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

-- Seed initial data
INSERT INTO books (name, author) VALUES
                                     ('The Great Gatsby', 'F. Scott Fitzgerald'),
                                     ('To Kill a Mockingbird', 'Harper Lee');