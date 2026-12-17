import React from "react";

function TableFormat(){
  const students = [
    { id: 1, name: "Malavika", age: 20, course: "BCA" },
    { id: 2, name: "Sivaranjani", age: 21, course: "BSc CS" },
    { id: 3, name: "Saravanan", age: 19, course: "BCA" },
    { id: 4, name: "Sarathi", age: 22, course: "BCom" },
  ];

  return (
    <div>
      <h2>Student Details</h2>
      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableFormat;