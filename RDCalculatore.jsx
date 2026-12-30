import { useState } from "react";

function RDCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (!amount || !rate || !years) return alert("Ellame fill pannu ma!");

    const P = Number(amount);
    const n = Number(years) * 12; // months
    const r = Number(rate) / 100 / 12; // monthly rate

    const maturity = P * (((1 + r) ** n - 1) / r) * (1 + r);
    const invested = P * n;
    const interest = maturity - invested;

    setResult({ maturity, invested, interest });
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{maxWidth: "500px"}}>
        <h3 className="text-center text-primary">🏦 RD Calculator</h3>
        <p className="text-center">Recurring Deposit</p>

        <label>Monthly Deposit ₹</label>
        <input type="number" className="form-control mb-3" placeholder="eg: 5000"
          value={amount} onChange={(e) => setAmount(e.target.value)} />

        <label>Interest Rate %</label>
        <input type="number" className="form-control mb-3" placeholder="eg: 6.5"
          value={rate} onChange={(e) => setRate(e.target.value)} />

        <label>Years</label>
        <input type="number" className="form-control mb-3" placeholder="eg: 5"
          value={years} onChange={(e) => setYears(e.target.value)} />

        <button className="btn btn-primary w-100" onClick={calculate}>
          Calculate 💰
        </button>

        {result && (
          <div className="alert alert-success mt-3">
            <p>💵 <b>Total Invested:</b> ₹{result.invested.toLocaleString("en-IN")}</p>
            <p>📈 <b>Total Interest:</b> ₹{Math.round(result.interest).toLocaleString("en-IN")}</p>
            <h4>🏆 Maturity Amount: ₹{Math.round(result.maturity).toLocaleString("en-IN")}</h4>
          </div>
        )}
      </div>
    </div>
  );
}
export default RDCalculator;