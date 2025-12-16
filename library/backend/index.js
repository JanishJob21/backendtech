const express = require('express');
const cors = require('cors');        // ✅ REQUIRED
const app = express();
const port = 3001;

app.use(cors());                     // ✅ ALLOW FRONTEND ACCESS
app.use(express.json());

// ------------------ BOOK DATA ------------------
let books = [
    { id: 1, title: 'Spider Man', author: 'Tobey Maguire', available: true },
    { id: 2, title: 'Thor', author: 'Job', available: true },
    { id: 3, title: 'Superman', author: 'James', available: false }
];

// ------------------ SERVER ------------------
app.listen(port, () => {
    console.log(`✅ Backend running at http://localhost:${port}`);
});

// ------------------ ROUTES ------------------

// Home
app.get('/', (req, res) => {
    res.send('Welcome to the Library Management API');
});

// Get all books
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// Get book by ID
app.get('/books/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    res.json(book);
});

// Add new book
app.post('/books', (req, res) => {
    const { title, author, available } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and Author are required"
        });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author,
        available: available ?? true
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// Update book
app.put('/books/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const { title, author, available } = req.body;

    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    book.title = title ?? book.title;
    book.author = author ?? book.author;
    book.available = available ?? book.available;

    res.json(book);
});

// Delete book
app.delete('/books/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }

    const deletedBook = books.splice(index, 1);
    res.json(deletedBook);
});
