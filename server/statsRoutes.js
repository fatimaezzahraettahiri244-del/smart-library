
const express = require('express');
const router = express.Router();

const { books, loans } = require('./data');

router.get('/', (req, res) => {
  const totalBooks = books.reduce(
    (sum, book) => sum + book.totalCopies,
    0
  );

  const activeLoans = loans.filter(
    (loan) => loan.status === 'active'
  ).length;

  const completedLoans = loans.filter(
    (loan) => loan.status === 'returned'
  ).length;

  const availableCopies = totalBooks - activeLoans;

  res.json({
    totalBooks,
    availableCopies,
    activeLoans,
    completedLoans,
  });
});

module.exports = router;
