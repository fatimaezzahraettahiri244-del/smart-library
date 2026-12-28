
export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  totalCopies: number;
  activeLoans: number;
  availableCopies: number;
  description: string;
  publishedYear: number;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateBookInput = {
  title: string;
  author: string;
  category: string;
  totalCopies: number;
  description: string;
  publishedYear: number;
};

export type UpdateBookInput = {
  title?: string;
  author?: string;
  category?: string;
  totalCopies?: number;
  description?: string;
  publishedYear?: number;
};

export type BookFilters = {
  search?: string;
  category?: string;
  availableOnly?: boolean;
};
