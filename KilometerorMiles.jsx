import React, { useState } from "react";

function KmToMiles() {
  const [km, setKm] = useState("");
  const [miles, setMiles] = useState("");

  // Event Handling - onClick
  function handleConvert() {
    let result = km * 0.621371;
    setMiles(result.toFixed(2));
  }

  return (
    <>
      <h2>Kilometer to Miles</h2>

      <label>Enter Kilometers: </label>
      <input
        type="number"
        value={km}
        placeholder="Enter Km"
        onChange={(e) => setKm(e.target.value)} 
      />
      <br /><br />

      <button onClick={handleConvert}>Convert</button>

      {miles && (
        <h3>{km} Km = {miles} Miles</h3>
      )}
    </>
  );
}

export default KmToMiles;