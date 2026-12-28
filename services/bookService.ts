
import { apiRequest } from './api';

import {
    Book,
    BookFilters,
    CreateBookInput,
    UpdateBookInput,
} from '../types/book';

export async function getBooks(
  filters?: BookFilters,
): Promise<Book[]> {
  const params = new URLSearchParams();

  if (filters?.search) {
    params.append('search', filters.search);
  }

  if (filters?.category) {
    params.append('category', filters.category);
  }

  if (filters?.availableOnly) {
    params.append('availableOnly', 'true');
  }

  const query = params.toString();

  return apiRequest<Book[]>(
    `/books${query ? `?${query}` : ''}`,
  );
}

export async function getBookById(
  id: string,
): Promise<Book> {
  return apiRequest<Book>(`/books/${id}`);
}

export async function createBook(
  book: CreateBookInput,
): Promise<Book> {
  return apiRequest<Book>('/books', {
    method: 'POST',
    body: book,
  });
}

export async function updateBook(
  id: string,
  book: UpdateBookInput,
): Promise<Book> {
  return apiRequest<Book>(`/books/${id}`, {
    method: 'PUT',
    body: book,
  });
}

export async function deleteBook(
  id: string,
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    `/books/${id}`,
    {
      method: 'DELETE',
    },
  );
}
