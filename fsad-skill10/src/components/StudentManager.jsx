import React, { useState } from 'react';
import './StudentManager.css';

const StudentManager = () => {
  const [students, setStudents] = useState([
    { id: 2, name: 'Anita', course: 'Java' },
    { id: 3, name: 'Kiran', course: 'Python' },
    { id: 4, name: 'Sneha', course: 'Data Science' },
    { id: 5, name: 'Arjun', course: 'NodeJS' },
    { id: 6, name: 'Ram', course: 'Pharm d' },
    { id: 1, name: 'Happie', course: 'React' },
  ]);

  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');

  const addStudent = () => {
    if (id && name && course) {
      setStudents([...students, { id: parseInt(id), name, course }]);
      setId('');
      setName('');
      setCourse('');
    }
  };

  const deleteStudent = (studentId) => {
    setStudents(students.filter((s) => s.id !== studentId));
  };

  return (
    <div className="container">
      <h2 className="title">Student Manager</h2>

      <div className="input-group">
        <input 
          className="input-id" type="number" placeholder="ID" 
          value={id} onChange={(e) => setId(e.target.value)} 
        />
        <input 
          className="input-text" type="text" placeholder="Name" 
          value={name} onChange={(e) => setName(e.target.value)} 
        />
        <input 
          className="input-text" type="text" placeholder="Course" 
          value={course} onChange={(e) => setCourse(e.target.value)} 
        />
        <button className="add-btn" onClick={addStudent}>Add Student</button>
      </div>

      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>
                <button className="delete-btn" onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentManager;