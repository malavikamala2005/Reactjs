import React, { useState } from "react";

function Fahrenheit() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const convert = () => {
    let f = (celsius * 9) / 5 + 32;
    setFahrenheit(f.toFixed(2));
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-header bg-success text-white text-center">
              <h4>Celsius to Fahrenheit</h4>
            </div>

            <div className="card-body text-center">
              <label className="form-label">Celsius (°C)</label>
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Ex: 100"
                value={celsius}
                onChange={(e) => setCelsius(e.target.value)}
              />

              <button className="btn btn-success w-100" onClick={convert}>
                Convert
              </button>

              {fahrenheit && (
                <div className="alert alert-success mt-3">
                  {celsius} °C = {fahrenheit} °F
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Fahrenheit;