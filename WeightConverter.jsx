import { useState } from "react";

function WeightConverter() {
  const [kg, setKg] = useState("");
  const [result, setResult] = useState(null);

  const convert = () => {
    if (kg === "") return alert("Weight fill pannu ma!");

    const k = Number(kg);

    setResult({
      gram: k * 1000,
      pound: k * 2.20462,
      ton: k / 1000,
      mg: k * 1000000
    });
  };

  return (
    <div className="container p-4">
      <div className="card mx-auto p-4 shadow text-center" style={{maxWidth:'500px'}}>
        <h2>⚖️ Weight Converter</h2>
        <p>KG ah Gram, Pound ah maathu ma</p>

        <input type="number" className="form-control my-3" placeholder="Weight in KG (eg: 50)"
               value={kg} onChange={(e) => setKg(e.target.value)} />

        <button className="btn btn-primary btn-lg" onClick={convert}>
          Convert ⚖️
        </button>

        {result && (
          <div className="alert alert-info mt-4 text-start">
            <h4 className="text-center">{kg} KG =</h4>
            <p>🟢 <b>Gram:</b> {result.gram} g</p>
            <p>🔵 <b>Pound:</b> {result.pound.toFixed(2)} lbs</p>
            <p>🟠 <b>Ton:</b> {result.ton} ton</p>
            <p>🟣 <b>Milligram:</b> {result.mg} mg</p>
          </div>
        )}
      </div>
    </div>
  );
}
export default WeightConverter;