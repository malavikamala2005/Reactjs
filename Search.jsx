import React, { useState } from "react";

function Search() {
  const [search, setSearch] = useState("");

  const students = [
    { id: 1, name: "Malavika", course: "BCA" },
    { id: 4, name: "Sivaranjani", course: "MSC" },
    { id: 4, name: "Saravanan", course: "MCA" },
    { id: 4, name: "Sarathi", course: "MCom" },
    { id: 4, name: "VinothKumar", course: "BCA" },
    { id: 4, name: "Hari", course: "BCom" },
  ];

  // Filter Method
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Student Search</h2>

      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredStudents.length === 0 && <p>No student found</p>}
    </div>
  );
}

export default Search;