import React, { useState } from "react";

function Demo1() {

  const [name, setName] = useState("");

  function handleChange(event) {
    setName(event.target.value);
  }

  return (
    <>
      <h2>Student Name</h2>

      <input
        type="text"
        placeholder="Enter your Name"
        value={name}
        onChange={handleChange}
      />

      <h2>Welcome {name}</h2>
    </>
  );
}

export default Demo1;