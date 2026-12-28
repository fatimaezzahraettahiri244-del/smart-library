
const express = require('express');
const router = express.Router();

const {
  books,
  loans,
  getBookWithStats,
} = require('./data');

// GET all books + search + filters
router.get('/', (req, res) => {
  let result = books.map(getBookWithStats);

  const { search, category, availableOnly } = req.query;

  if (search) {
    const keyword = search.toLowerCase();

    result = result.filter(
      (book) =>
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword)
    );
  }

  if (category) {
    result = result.filter(
      (book) => book.category === category
    );
  }

  if (availableOnly === 'true') {
    result = result.filter(
      (book) => book.availableCopies > 0
    );
  }

  res.json(result);
});

// GET one book
router.get('/:id', (req, res) => {
  const book = books.find(
    (item) => item.id === req.params.id
  );

  if (!book) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  res.json(getBookWithStats(book));
});

// CREATE book
router.post('/', (req, res) => {
  const {
    title,
    author,
    category,
    totalCopies,
    description,
    publishedYear,
  } = req.body;

  if (
    !title?.trim() ||
    !author?.trim() ||
    !category?.trim()
  ) {
    return res.status(400).json({
      message: 'Title, author and category are required',
    });
  }

  if (
    !Number.isInteger(totalCopies) ||
    totalCopies < 1
  ) {
    return res.status(400).json({
      message: 'Total copies must be a positive integer',
    });
  }

  if (
    !Number.isInteger(publishedYear) ||
    publishedYear < 1
  ) {
    return res.status(400).json({
      message: 'Invalid publication year',
    });
  }

  const newBook = {
    id: Date.now().toString(),
    title: title.trim(),
    author: author.trim(),
    category: category.trim(),
    totalCopies,
    description: description || '',
    publishedYear,
  };

  books.push(newBook);

  res.status(201).json(getBookWithStats(newBook));
});

// UPDATE book
router.put('/:id', (req, res) => {
  const book = books.find(
    (item) => item.id === req.params.id
  );

  if (!book) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const {
    title,
    author,
    category,
    totalCopies,
    description,
    publishedYear,
  } = req.body;

  const activeLoans = loans.filter(
    (loan) =>
      loan.bookId === book.id &&
      loan.status === 'active'
  ).length;

  if (
    totalCopies !== undefined &&
    (!Number.isInteger(totalCopies) ||
      totalCopies < activeLoans ||
      totalCopies < 1)
  ) {
    return res.status(400).json({
      message: `Total copies cannot be less than active loans (${activeLoans})`,
    });
  }

  if (
    title !== undefined &&
    (typeof title !== 'string' || !title.trim())
  ) {
    return res.status(400).json({
      message: 'Title cannot be empty',
    });
  }

  if (
    author !== undefined &&
    (typeof author !== 'string' || !author.trim())
  ) {
    return res.status(400).json({
      message: 'Author cannot be empty',
    });
  }

  if (
    category !== undefined &&
    (typeof category !== 'string' || !category.trim())
  ) {
    return res.status(400).json({
      message: 'Category cannot be empty',
    });
  }

  if (
    publishedYear !== undefined &&
    (!Number.isInteger(publishedYear) || publishedYear < 1)
  ) {
    return res.status(400).json({
      message: 'Invalid publication year',
    });
  }

  Object.assign(book, {
    ...(title !== undefined ? { title: title.trim() } : {}),
    ...(author !== undefined ? { author: author.trim() } : {}),
    ...(category !== undefined ? { category: category.trim() } : {}),
    ...(totalCopies !== undefined ? { totalCopies } : {}),
    ...(description !== undefined ? { description } : {}),
    ...(publishedYear !== undefined ? { publishedYear } : {}),
  });

  res.json(getBookWithStats(book));
});

// DELETE book
router.delete('/:id', (req, res) => {
  const index = books.findIndex(
    (item) => item.id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      message: 'Book not found',
    });
  }

  const activeLoans = loans.some(
    (loan) =>
      loan.bookId === req.params.id &&
      loan.status === 'active'
  );

  if (activeLoans) {
    return res.status(400).json({
      message: 'Cannot delete a book with active loans',
    });
  }

  books.splice(index, 1);

  res.json({
    message: 'Book deleted successfully',
  });
});

module.exports = router;
