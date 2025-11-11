# Book API - Dev Container Project

A simple CRUD RESTful API for managing books, built with Express, TypeScript, and PostgreSQL in a dev container environment.

## Features

- Express.js with TypeScript
- PostgreSQL database
- Docker Compose dev container setup
- CRUD operations for books
- Hot-reloading with ts-node-dev

## Prerequisites

- Docker and Docker Compose
- VS Code with Remote - Containers extension (optional but recommended)

## Getting Started

### Option 1: Using VS Code Dev Container

1. Open the project in VS Code
2. Press `F1` and select "Dev Containers: Reopen in Container"
3. Wait for the container to build and start
4. The API will be available at `http://localhost:3000`

### Option 2: Using Docker Compose Directly

1. Clone the repository
2. Start the containers:
   ```bash
   docker-compose up -d
   ```
3. The API will be available at `http://localhost:3000`

## API Endpoints

### Books

- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get a book by ID
- `POST /api/books` - Create a new book
- `PUT /api/books/:id` - Update a book
- `DELETE /api/books/:id` - Delete a book

### Health Check

- `GET /health` - Server health status

## Example Usage

### Get all books
```bash
curl http://localhost:3000/api/books
```

### Get a specific book
```bash
curl http://localhost:3000/api/books/1
```

### Create a new book
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"name": "1984", "author": "George Orwell"}'
```

### Update a book
```bash
curl -X PUT http://localhost:3000/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "The Great Gatsby (Updated)", "author": "F. Scott Fitzgerald"}'
```

### Delete a book
```bash
curl -X DELETE http://localhost:3000/api/books/1
```

## Database

The PostgreSQL database is automatically initialized with:
- A `books` table with fields: `id`, `name`, `author`, `created_at`
- Two seed books:
    - "The Great Gatsby" by F. Scott Fitzgerald
    - "To Kill a Mockingbird" by Harper Lee

### Manual Migration

If you need to run the migration script manually:
```bash
npm run migrate
```

## Development

The project uses `ts-node-dev` for hot-reloading. Any changes to TypeScript files will automatically restart the server.

### Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run compiled JavaScript
- `npm run migrate` - Run database migrations
- `npm run lint` - Lint TypeScript files
- `npm run format` - Format code with Prettier

## Project Structure

```
book-api/
├── .devcontainer/
│   └── devcontainer.json
├── db/
│   └── init.sql
├── scripts/
│   └── migrate.sh
├── src/
│   ├── models/
│   │   └── book.model.ts
│   ├── routes/
│   │   └── book.routes.ts
│   ├── services/
│   │   └── book.service.ts
│   ├── db.ts
│   └── index.ts
├── docker-compose.yml
├── Dockerfile
├── package.json
└── tsconfig.json
```

## Environment Variables

See `.env.example` for available environment variables. The default configuration works with the Docker Compose setup.