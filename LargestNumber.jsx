import React, { useState } from "react";

function LargestNumber() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  function checkLargest() {
    if (Number(num1) > Number(num2)) {
      setResult(num1 + " is Largest");
    } else if (Number(num2) > Number(num1)) {
      setResult(num2 + " is Largest");
    } else {
      setResult("Both are Equal");
    }
  }

  return (
    <div>
      <h2>Largest of Two Numbers</h2>

      <label>First Number</label>
      <br />
      <input
        type="number"
        placeholder="Ex: 10"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <br /><br />

      <label>Second Number</label>
      <br />
      <input
        type="number"
        placeholder="Ex: 20"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />
      <br /><br />

      <button onClick={checkLargest}>Check Largest</button>

      {result && <h3>{result}</h3>}
    </div>
  );
}

export default LargestNumber