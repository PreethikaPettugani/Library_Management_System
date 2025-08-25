import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { variables } from './Variable';
import './Author.css';

const api = axios.create({
  baseURL: variables.API_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

function Author() {
  const [authors, setAuthors] = useState([]);
  const [modalTitle, setModalTitle] = useState('');
  const [AuthorId, setAuthorId] = useState(0);
  const [Name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [idFilter, setIdFilter] = useState('');

  const refreshList = () => {
    api.get('Author')
      .then(res => setAuthors(res.data))
      .catch(() => alert('Failed to fetch authors.'));
  };

  useEffect(() => {
    refreshList();
  }, []);

  const createClick = () => {
    api.post('Author', {
      name: Name,
      email: Email
    })
    .then(() => {
      alert('Author added successfully!');
      refreshList();
    })
    .catch(() => alert('Failed to add.'));
  };

  const updateClick = () => {
    api.put(`Author/${AuthorId}`, {
      authorId: AuthorId,
      name: Name,
      email: Email
    })
    .then(() => {
      alert('Author updated successfully!');
      refreshList();
    })
    .catch(() => alert('Failed to update.'));
  };

  const deleteClick = (id) => {
    if (window.confirm('Are you sure?')) {
      api.delete(`Author/${id}`)
        .then(() => {
          alert('Author deleted successfully!');
          refreshList();
        })
        .catch(() => alert('Failed to delete.'));
    }
  };

  const addClick = () => {
    setModalTitle("Add Author");
    setAuthorId(0);
    setName('');
    setEmail('');
  };

  const editClick = (author) => {
    setModalTitle("Edit Author");
    setAuthorId(author.authorId);
    setName(author.name);
    setEmail(author.email);
  };

  const filterById = () => {
    if (idFilter.trim() === '') {
      refreshList();
      return;
    }
    api.get(`Author/${idFilter}`)
      .then(res => setAuthors([res.data]))
      .catch(() => alert('Author not found'));
  };

  return (
    <div className="author-container">
      <h3 className="mt-3">Authors</h3>

      <div className="author-toolbar">
        <input className="form-control author-search" placeholder="Search by ID"
               value={idFilter} onChange={e => setIdFilter(e.target.value)} />
        <button className="btn btn-outline-primary author-search-btn" onClick={filterById}>
          Search
        </button>
        <button className="btn btn-primary author-add-btn"
                data-bs-toggle="modal" data-bs-target="#authorModal"
                onClick={addClick}>
          Add Author
        </button>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>AuthorId</th>
            <th>AuthorName</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {authors.map(a => (
            <tr key={a.authorId}>
              <td>{a.authorId}</td>
              <td>{a.name}</td>
              <td>{a.email}</td>
              <td>
                <button className="btn btn-warning author-edit-btn"
                        data-bs-toggle="modal" data-bs-target="#authorModal"
                        onClick={() => editClick(a)}>
                  ✍️Edit
                </button>
                <button className="btn btn-danger author-delete-btn"
                        onClick={() => deleteClick(a.authorId)}>
                  🗑️Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="modal fade" id="authorModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{modalTitle}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              <div className="input-group mb-3">
                <span className="input-group-text">Name</span>
                <input type="text" className="form-control"
                       value={Name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="input-group mb-3">
                <span className="input-group-text">Email</span>
                <input type="email" className="form-control"
                       value={Email} onChange={e => setEmail(e.target.value)} />
              </div>

              {AuthorId === 0 ? (
                <button type="button" className="btn btn-primary"
                        onClick={createClick}>
                  Create
                </button>
              ) : (
                <button type="button" className="btn btn-primary"
                        onClick={updateClick}>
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

export default Author;
