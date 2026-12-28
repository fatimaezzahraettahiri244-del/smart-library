
const books = [
  {
    id: '1',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Programming',
    totalCopies: 5,
    description: 'A handbook of agile software craftsmanship.',
    publishedYear: 2008,
  },
  {
    id: '2',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    category: 'Programming',
    totalCopies: 4,
    description: 'Practical advice for modern software developers.',
    publishedYear: 1999,
  },
  {
    id: '3',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Computer Science',
    totalCopies: 3,
    description: 'A comprehensive introduction to algorithms.',
    publishedYear: 2009,
  },
  {
    id: '4',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Personal Development',
    totalCopies: 6,
    description: 'Build good habits and break bad ones.',
    publishedYear: 2018,
  },
  {
    id: '5',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    totalCopies: 4,
    description: 'A journey about dreams and personal destiny.',
    publishedYear: 1988,
  },
  {
    id: '6',
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz',
    category: 'Database',
    totalCopies: 3,
    description: 'Fundamental concepts of database systems.',
    publishedYear: 2019,
  },
  {
    id: '7',
    title: 'Deep Learning',
    author: 'Ian Goodfellow',
    category: 'Artificial Intelligence',
    totalCopies: 2,
    description: 'An introduction to deep learning.',
    publishedYear: 2016,
  },
  {
    id: '8',
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    category: 'Finance',
    totalCopies: 5,
    description: 'Lessons about money and financial education.',
    publishedYear: 1997,
  },
];

const loans = [
  {
    id: '1',
    bookId: '1',
    bookTitle: 'Clean Code',
    borrowerName: 'Sara Ahmed',
    borrowerEmail: 'sara@example.com',
    borrowDate: '2026-12-10',
    dueDate: '2026-12-24',
    returnDate: null,
    status: 'active',
  },
  {
    id: '2',
    bookId: '2',
    bookTitle: 'The Pragmatic Programmer',
    borrowerName: 'Youssef Ali',
    borrowerEmail: 'youssef@example.com',
    borrowDate: '2026-12-08',
    dueDate: '2026-12-22',
    returnDate: null,
    status: 'active',
  },
  {
    id: '3',
    bookId: '4',
    bookTitle: 'Atomic Habits',
    borrowerName: 'Salma Omar',
    borrowerEmail: 'salma@example.com',
    borrowDate: '2026-11-01',
    dueDate: '2026-11-15',
    returnDate: '2026-11-12',
    status: 'returned',
  },
];

function getAvailableCopies(book) {
  const activeLoans = loans.filter(
    (loan) =>
      loan.bookId === book.id &&
      loan.status === 'active',
  ).length;

  return book.totalCopies - activeLoans;
}

function getBookWithStats(book) {
  const activeLoans = loans.filter(
    (loan) =>
      loan.bookId === book.id &&
      loan.status === 'active',
  ).length;

  return {
    ...book,
    activeLoans,
    availableCopies: getAvailableCopies(book),
  };
}

module.exports = {
  books,
  loans,
  getAvailableCopies,
  getBookWithStats,
};
