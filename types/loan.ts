
export type LoanStatus = 'active' | 'returned';

export type Loan = {
  id: string;
  bookId: string;
  bookTitle: string;
  borrowerName: string;
  borrowerEmail: string;
  borrowDate: string;
  dueDate: string;
  returnDate: string | null;
  status: LoanStatus;
};

export type CreateLoanInput = {
  bookId: string;
  borrowerName: string;
  borrowerEmail: string;
};

export type LoanFilters = {
  status?: LoanStatus;
  search?: string;
};

export type LibraryStats = {
  totalBooks: number;
  availableCopies: number;
  activeLoans: number;
  completedLoans: number;
};
