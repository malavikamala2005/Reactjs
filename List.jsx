import React from "react";

function List() {
  const students = [
    { id: 1, name: "Malavika", course: "BCA" },
    { id: 2, name: "Priya", course: "BSc CS" },
    { id: 3, name: "Anu", course: "BCA" },
  ];

  return (
    <div>
      <h2>Student List</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;