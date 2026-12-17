import React, { useState } from "react";

function State() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Malavika");

  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setName("Priya")}>
        Change Name
      </button>

     
    </div>
  );
}

export default State;