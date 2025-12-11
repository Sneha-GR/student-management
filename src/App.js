import React, { useEffect, useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentTable from './components/StudentTable';

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const raw = localStorage.getItem('students');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });

  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  function handleAddStudent({ name, roll, className }) {
    if (!name.trim() || !roll.trim() || !className.trim())
      return { ok: false, message: 'All fields required' };

    const rollExists = students.some(
      s => s.roll.toLowerCase() === roll.toLowerCase()
    );
    if (rollExists) return { ok: false, message: 'Roll number must be unique' };

    const id = students.length + 1;
    const newStudent = { id, name, roll, className };

    setStudents(prev => [...prev, newStudent]);
    return { ok: true };
  }

  function handleDeleteStudent(id) {
    setStudents(prev => prev.filter(s => s.id !== id));
  }

  function handleEditStudent(edited) {
    if (!edited.name.trim() || !edited.roll.trim() || !edited.className.trim())
      return { ok: false, message: 'All fields required' };

    const rollUsed = students.some(
      s => s.roll.toLowerCase() === edited.roll.toLowerCase() && s.id !== edited.id
    );
    if (rollUsed) return { ok: false, message: 'Roll number must be unique' };

    setStudents(prev =>
      prev.map(s =>
        s.id === edited.id ? edited : s
      )
    );

    return { ok: true };
  }

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header>
        <h1>Student List Management SPA</h1>
        <p>Add, edit, delete and search students — built with React.</p>
      </header>

      <main>
        <section className="form-section">
          <StudentForm onAdd={handleAddStudent} />
        </section>

        <section className="list-section">
          <div className="search-row">
            <input
              type="text"
              placeholder="Search by student name..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <StudentTable
            students={filtered}
            onDelete={handleDeleteStudent}
            onEdit={handleEditStudent}
            originalCount={students.length}
          />
        </section>
      </main>

      <footer>
        <small>Generated IDs follow students.length + 1 rule.</small>
      </footer>
    </div>
  );
}
