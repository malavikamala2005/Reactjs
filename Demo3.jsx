import React, { useState } from "react";

function Demo3() {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Welcome " + name);
  }

  return (
    <>
      <h1>Student Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <p>
            <button type="submit">Submit</button>
            <button type="reset" onClick={()=>setName("")}>Reset</button>
        </p>
      </form>
    </>
  );
}

export default Demo3;