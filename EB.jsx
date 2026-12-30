import { useState } from "react";

function EB() {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [bill, setBill] = useState(null);

  const calculate = () => {
    if (name === "" || unit === "") return alert("Name & Unit fill pannu ma!");

    const u = Number(unit);
    let amount = 0;

    // Tamil Nadu EB Slab
    if (u <= 100) amount = 0; // Free
    else if (u <= 200) amount = (u - 100) * 2.25;
    else if (u <= 400) amount = 100 * 2.25 + (u - 200) * 4.5;
    else if (u <= 500) amount = 100 * 2.25 + 200 * 4.5 + (u - 400) * 6;
    else amount = 100 * 2.25 + 200 * 4.5 + 100 * 6 + (u - 500) * 8;

    setBill(amount);
  };

  return (
    <div className="container p-4">
      <div className="card mx-auto p-4 shadow text-center" style={{maxWidth:'500px'}}>
        <h2>💡 EB Bill Calculator</h2>
        <p>Tamil Nadu Electricity Bill</p>

        <input className="form-control my-2" placeholder="Consumer Name"
               value={name} onChange={(e) => setName(e.target.value)} />

        <input type="number" className="form-control my-2" placeholder="Total Units (eg: 250)"
               value={unit} onChange={(e) => setUnit(e.target.value)} />

        <button className="btn btn-warning btn-lg mt-2" onClick={calculate}>
          Calculate Bill ⚡
        </button>

        {bill !== null && (
          <div className="alert alert-success mt-4">
            <h4>👤 {name}</h4>
            <p><b>Units:</b> {unit} Units</p>
            <h3>💰 Bill Amount: ₹{bill.toFixed(2)}</h3>
            {unit <= 100 && <p>🎉 100 Units Free ma!</p>}
          </div>
        )}

        <small className="text-muted mt-2">
          0-100: Free | 101-200: ₹2.25 | 201-400: ₹4.5 | 401-500: ₹6 | 500+: ₹8
        </small>
      </div>
    </div>
  );
}
export default EB;