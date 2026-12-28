
const express = require('express');
const router = express.Router();

const { books, loans } = require('./data');

// GET all loans + filters
router.get('/', (req, res) => {
  let result = [...loans];

  const { status, search } = req.query;

  if (status) {
    result = result.filter(
      (loan) => loan.status === status
    );
  }

  if (search) {
    const keyword = search.toLowerCase();

    result = result.filter(
      (loan) =>
        loan.bookTitle.toLowerCase().includes(keyword) ||
        loan.borrowerName.toLowerCase().includes(keyword) ||
        loan.borrowerEmail.toLowerCase().includes(keyword)
    );
  }

  res.json(result);
});

// CREATE a new loan
router.post('/', (req, res) => {
  const {
    bookId,
    borrowerName,
    borrowerEmail,
  } = req.body;

  if (
    !bookId ||
    !borrowerName?.trim() ||
    !borrowerEmail?.trim()
  ) {
    return res.status(400).json({
      message: 'Book ID, borrower name and email are required',
    });
  }

  const book = books.find(
    (item) => item.id === String(bookId)
  );

  if (!book) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const activeLoans = loans.filter(
    (loan) =>
      loan.bookId === book.id &&
      loan.status === 'active'
  ).length;

  const availableCopies = book.totalCopies - activeLoans;

  if (availableCopies <= 0) {
    return res.status(400).json({
      message: 'No available copies for this book',
    });
  }

  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(dueDate.getDate() + 14);

  const newLoan = {
    id: Date.now().toString(),
    bookId: book.id,
    bookTitle: book.title,
    borrowerName: borrowerName.trim(),
    borrowerEmail: borrowerEmail.trim(),
    borrowDate: today.toISOString().split('T')[0],
    dueDate: dueDate.toISOString().split('T')[0],
    returnDate: null,
    status: 'active',
  };

  loans.push(newLoan);

  res.status(201).json(newLoan);
});

// RETURN a book
router.put('/:id/return', (req, res) => {
  const loan = loans.find(
    (item) => item.id === req.params.id
  );

  if (!loan) {
    return res.status(404).json({
      message: 'Loan not found',
    });
  }

  if (loan.status === 'returned') {
    return res.status(400).json({
      message: 'This book has already been returned',
    });
  }

  loan.status = 'returned';
  loan.returnDate = new Date()
    .toISOString()
    .split('T')[0];

  res.json(loan);
});

module.exports = router;
