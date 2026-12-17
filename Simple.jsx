import React, { useState } from "react";

function Simple() {
  const [fahrenheit, setFahrenheit] = useState("");
  const [celsius, setCelsius] = useState("");

  const convert = () => {
    let c = ((fahrenheit - 32) * 5) / 9;
    setCelsius(c.toFixed(2));
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h4>Fahrenheit to Celsius</h4>
            </div>

            <div className="card-body text-center">
              <label className="form-label">Fahrenheit (°F)</label>
              <input
                type="number"
                className="form-control mb-3"
                placeholder="Ex: 100"
                value={fahrenheit}
                onChange={(e) => setFahrenheit(e.target.value)}
              />

              <button className="btn btn-success w-100" onClick={convert}>
                Convert
              </button>

              {celsius && (
                <div className="alert alert-success mt-3">
                  {fahrenheit} °F = {celsius} °C
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Simple;