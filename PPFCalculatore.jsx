import { useState } from "react";

function PPFCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("7.1");
  const [years, setYears] = useState("15");
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (!amount) return alert("Yearly Amount fill pannu ma!");

    const P = Number(amount);
    const r = Number(rate) / 100;
    const n = Number(years);

    const maturity = P * (((1 + r) ** n - 1) / r) * (1 + r);
    const invested = P * n;
    const interest = maturity - invested;

    setResult({ maturity, invested, interest });
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow mx-auto" style={{maxWidth: "500px"}}>
        <h3 className="text-center text-success">🏦 PPF Calculator</h3>
        <p className="text-center">Public Provident Fund</p>

        <label>Yearly Investment ₹</label>
        <input type="number" className="form-control mb-3" placeholder="eg: 150000"
          value={amount} onChange={(e) => setAmount(e.target.value)} />

        <label>Interest Rate %</label>
        <input type="number" className="form-control mb-3"
          value={rate} onChange={(e) => setRate(e.target.value)} />

        <label>Years</label>
        <input type="number" className="form-control mb-3"
          value={years} onChange={(e) => setYears(e.target.value)} />

        <button className="btn btn-success w-100" onClick={calculate}>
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
export default PPFCalculator;