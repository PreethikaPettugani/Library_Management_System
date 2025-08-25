import React, { useState, useEffect } from 'react';
import { variables } from './Variable';
import "./Book.css";

function Book() {
  const [books, setBooks] = useState([]);
  const [modalTitle, setModalTitle] = useState('');
  const [BookId, setBookId] = useState(0);
  const [Title, setTitle] = useState('');
  const [YearPublished, setYearPublished] = useState('');
  const [AuthorId, setAuthorId] = useState('');

  const [idFilter, setIdFilter] = useState('');
  const [authorIdFilter, setAuthorIdFilter] = useState('');

  // get all books
  const refreshList = () => {
    fetch(variables.API_URL + 'Book')
      .then(res => res.json())
      .then(data => setBooks(data));
  };

  useEffect(() => {
    refreshList();
  }, []);

  // Add book
  const createClick = () => {
    fetch(variables.API_URL + 'Book', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: Title,
        yearPublished: parseInt(YearPublished),
        authorId: parseInt(AuthorId)
      })
    })
      .then(res => res.json())
      .then(() => {
        alert('Book added successfully!');
        refreshList();
      })
      .catch(() => alert('Failed to add.'));
  };

  // Update book
  const updateClick = () => {
    fetch(variables.API_URL + `Book/${BookId}`, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        bookId: BookId,
        title: Title,
        yearPublished: parseInt(YearPublished),
        authorId: parseInt(AuthorId)
      })
    })
      .then(res => res.json())
      .then(() => {
        alert('Book updated successfully!');
        refreshList();
      })
      .catch(() => alert('Failed to update.'));
  };

  // Delete book
  const deleteClick = (id) => {
    if (window.confirm('Are you sure?')) {
      fetch(variables.API_URL + `Book/${id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      })
        .then(res => res.json())
        .then(() => {
          alert('Book deleted successfully!');
          refreshList();
        })
        .catch(() => alert('Failed to delete.'));
    }
  };

  const addClick = () => {
    setModalTitle("Add Book");
    setBookId(0);
    setTitle('');
    setYearPublished('');
    setAuthorId('');
  };

  const editClick = (bk) => {
    setModalTitle("Edit Book");
    setBookId(bk.bookId);
    setTitle(bk.title);
    setYearPublished(bk.yearPublished);
    setAuthorId(bk.authorId);
  };

  // Filter by Book ID
  const filterById = () => {
    if (idFilter.trim() === '') {
      refreshList();
      return;
    }
    fetch(variables.API_URL + `Book/${idFilter}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setBooks([data]);
      })
      .catch(() => alert('Book not found'));
  };

  // Filter by Author ID
  const filterByAuthorId = () => {
    if (authorIdFilter.trim() === '') {
      refreshList();
      return;
    }
    fetch(variables.API_URL + `Book/byauthor/${authorIdFilter}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => {
        setBooks(data);
      })
      .catch(() => alert('No books found for this Author ID'));
  };

  return (
    <div className="book-container container">
      <h3 className="mt-3">Books</h3>

      <div className="book-controls">
        <div className="book-controls-top">
          <input
            className="form-control"
            placeholder="Search by Book ID"
            value={idFilter}
            onChange={e => setIdFilter(e.target.value)}
          />
          <button
            className="btn btn-outline-primary"
            onClick={filterById}
          >
            Search Book
          </button>
          <button
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#bookModal"
            onClick={addClick}
          >
            Add Book
          </button>
        </div>

        <div className="book-controls-author">
          <input
            className="form-control"
            placeholder="Search by Author ID"
            value={authorIdFilter}
            onChange={e => setAuthorIdFilter(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={filterByAuthorId}
          >
            Search Book
          </button>
        </div>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>BookId</th>
            <th>Title</th>
            <th>YearPublished</th>
            <th>AuthorId</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(bk => (
            <tr key={bk.bookId}>
              <td>{bk.bookId}</td>
              <td>{bk.title}</td>
              <td>{bk.yearPublished}</td>
              <td>{bk.authorId}</td>
              <td>
                <button
                  className="btn btn-warning me-2"
                  data-bs-toggle="modal"
                  data-bs-target="#bookModal"
                  onClick={() => editClick(bk)}
                >
                  ✍️ Edit
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteClick(bk.bookId)}
                >
                  🗑️ Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="modal fade" id="bookModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{modalTitle}</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div className="modal-body">
              <div className="input-group mb-3">
                <span className="input-group-text">Title</span>
                <input
                  type="text"
                  className="form-control"
                  value={Title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>
              <div className="input-group mb-3">
                <span className="input-group-text">Year Published</span>
                <input
                  type="number"
                  className="form-control"
                  value={YearPublished}
                  onChange={e => setYearPublished(e.target.value)}
                />
              </div>
              <div className="input-group mb-3">
                <span className="input-group-text">AuthorId</span>
                <input
                  type="number"
                  className="form-control"
                  value={AuthorId}
                  onChange={e => setAuthorId(e.target.value)}
                />
              </div>

              {BookId === 0 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={createClick}
                >
                  Create
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={updateClick}
                >
                  Update
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Book;
