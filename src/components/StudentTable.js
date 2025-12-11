import React, { useState } from 'react';

export default function StudentTable({ students, onDelete, onEdit, originalCount }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ name: '', roll: '', className: '' });
  const [error, setError] = useState('');

  function startEdit(s) {
    setEditingId(s.id);
    setDraft({ name: s.name, roll: s.roll, className: s.className });
    setError('');
  }

  function cancelEdit() {
    setEditingId(null);
    setDraft({ name: '', roll: '', className: '' });
    setError('');
  }

  function saveEdit(id) {
    if (!draft.name.trim() || !draft.roll.trim() || !draft.className.trim()) {
      setError('All fields are required.');
      return;
    }

    const result = onEdit({ id, ...draft });
    if (!result.ok) {
      setError(result.message);
      return;
    }

    setEditingId(null);
  }

  if (students.length === 0) {
    return <div className="no-data">No students found.</div>;
  }

  return (
    <div className="student-table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Roll Number</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.id}</td>

              <td>
                {editingId === s.id ? (
                  <input
                    value={draft.name}
                    onChange={e => setDraft({ ...draft, name: e.target.value })}
                  />
                ) : (
                  s.name
                )}
              </td>

              <td>
                {editingId === s.id ? (
                  <input
                    value={draft.roll}
                    onChange={e => setDraft({ ...draft, roll: e.target.value })}
                  />
                ) : (
                  s.roll
                )}
              </td>

              <td>
                {editingId === s.id ? (
                  <input
                    value={draft.className}
                    onChange={e =>
                      setDraft({ ...draft, className: e.target.value })
                    }
                  />
                ) : (
                  s.className
                )}
              </td>

              <td>
                {editingId === s.id ? (
                  <>
                    <button onClick={() => saveEdit(s.id)}>Save</button>
                    <button onClick={cancelEdit} className="btn-secondary">
                      Cancel
                    </button>
                    {error && <div className="row-error">{error}</div>}
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(s)}>Edit</button>
                    <button onClick={() => onDelete(s.id)} className="btn-danger">
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="info-row">
        Showing {students.length} of {originalCount} students
      </div>
    </div>
  );
}
