import { useState } from "react";

function AgeCalculator() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState("");

  const calculate = () => {
    if (dob === "") return alert("Date of Birth select pannu !");

    const birth = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      days += 30;
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    setAge(`🎉 Un Age: ${years} Years, ${months} Months, ${days} Days`);
  };

  return (
    <div className="container p-5">
      <div className="card mx-auto text-center p-4 shadow" style={{maxWidth:'450px'}}>
        <h1>🎂 Age Calculator</h1>
        <p>Un Date of Birth select pannu ma</p>

        <input type="date" className="form-control my-3"
               value={dob} onChange={(e) => setDob(e.target.value)} />

        <button className="btn btn-primary btn-lg" onClick={calculate}>
          Calculate Age
        </button>

        {age && (
          <div className="alert alert-success mt-4">
            <h4>{age}</h4>
          </div>
        )}
      </div>
    </div>
  );
}
export default AgeCalculator;