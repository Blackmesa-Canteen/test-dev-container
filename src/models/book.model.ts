export interface Book {
    id: number;
    name: string;
    author: string;
    created_at?: Date;
}

export interface CreateBookDto {
    name: string;
    author: string;
}

export interface UpdateBookDto {
    name?: string;
    author?: string;
}