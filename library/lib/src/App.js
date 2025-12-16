import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:3001/books";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [available, setAvailable] = useState(true);
  const [editId, setEditId] = useState(null);

  // Fetch books
  const fetchBooks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setBooks(data);
  };

  // Add / Update book
  const saveBook = async () => {
    if (!title || !author) {
      alert("Title and Author required");
      return;
    }

    if (editId) {
      // UPDATE
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, available })
      });
    } else {
      // ADD
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, available })
      });
    }

    clearForm();
    fetchBooks();
  };

  // Edit book
  const editBook = (book) => {
    setEditId(book.id);
    setTitle(book.title);
    setAuthor(book.author);
    setAvailable(book.available);
  };

  // Delete book
  const deleteBook = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchBooks();
  };

  // Clear form
  const clearForm = () => {
    setEditId(null);
    setTitle("");
    setAuthor("");
    setAvailable(true);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="container">
      <h2>📚 Library Management System</h2>

      <h3>{editId ? "Update Book" : "Add Book"}</h3>

      <div className="form-group">
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>

      <div className="checkbox">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
        />
        <span>Available</span>
      </div>

      <button className="primary-btn" onClick={saveBook}>
        {editId ? "Update Book" : "Add Book"}
      </button>

      {editId && (
        <button className="cancel-btn" onClick={clearForm}>
          Cancel
        </button>
      )}

      <hr />

      <h3>Book List</h3>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Available</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>
                <span
                  className={`badge ${
                    book.available ? "available" : "not-available"
                  }`}
                >
                  {book.available ? "Yes" : "No"}
                </span>
              </td>
              <td>
                <button
                  className="edit-btn"
                  onClick={() => editBook(book)}
                >
                  Edit
                </button>{" "}
                <button
                  className="delete-btn"
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
