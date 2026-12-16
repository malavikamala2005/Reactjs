import React, { useState } from "react";

function VoteCheck() {
  const [age, setAge] = useState(0);

  return (
    <>
      <h2>Vote Eligibility Check</h2>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
      />

      {age >= 18 && <h3>Eligible to Vote</h3>}
      {age > 0 && age < 18 && <h3>Not Eligible to Vote</h3>}
    </>
  );
}

export default VoteCheck