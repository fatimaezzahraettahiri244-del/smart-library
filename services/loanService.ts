
import { apiRequest } from './api';

import {
    CreateLoanInput,
    LibraryStats,
    Loan,
    LoanFilters,
} from '../types/loan';

export async function getLoans(
  filters?: LoanFilters,
): Promise<Loan[]> {
  const params = new URLSearchParams();

  if (filters?.status) {
    params.append('status', filters.status);
  }

  if (filters?.search) {
    params.append('search', filters.search);
  }

  const query = params.toString();

  return apiRequest<Loan[]>(
    `/loans${query ? `?${query}` : ''}`,
  );
}

export async function createLoan(
  loan: CreateLoanInput,
): Promise<Loan> {
  return apiRequest<Loan>('/loans', {
    method: 'POST',
    body: loan,
  });
}

export async function returnLoan(
  id: string,
): Promise<Loan> {
  return apiRequest<Loan>(`/loans/${id}/return`, {
    method: 'PUT',
  });
}

export async function getLibraryStats(): Promise<LibraryStats> {
  return apiRequest<LibraryStats>('/stats');
}
