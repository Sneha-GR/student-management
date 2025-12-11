import React, { useState } from 'react';

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState('');

  function clearForm() {
    setName('');
    setRoll('');
    setClassName('');
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!name.trim() || !roll.trim() || !className.trim()) {
      setError('All fields are required.');
      return;
    }

    const result = onAdd({ name, roll, className });
    if (!result.ok) {
      setError(result.message);
      return;
    }

    clearForm();
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>Add New Student</h2>

      <label>
        Student Name
        <input value={name} onChange={e => setName(e.target.value)} />
      </label>

      <label>
        Roll Number
        <input value={roll} onChange={e => setRoll(e.target.value)} />
      </label>

      <label>
        Class
        <input value={className} onChange={e => setClassName(e.target.value)} />
      </label>

      {error && <div className="error">{error}</div>}

      <div className="form-actions">
        <button type="submit">Add Student</button>
        <button type="button" className="btn-secondary" onClick={clearForm}>
          Clear
        </button>
      </div>
    </form>
  );
}
