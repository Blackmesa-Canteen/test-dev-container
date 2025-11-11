#!/bin/bash

# Load environment variables
set -a
source .env 2>/dev/null || true
set +a

# Database configuration
DB_HOST=${DB_HOST:-postgres}
DB_PORT=${DB_PORT:-5432}
DB_NAME=${DB_NAME:-bookdb}
DB_USER=${DB_USER:-postgres}

export PGPASSWORD=${DB_PASSWORD:-postgres}

echo "Running database migrations..."

# Run the SQL script
psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -f db/init.sql

if [ $? -eq 0 ]; then
    echo "Migration completed successfully!"
else
    echo "Migration failed!"
    exit 1
fi