import React from "react";
import useEBBill from "./useEBBill";

function EBBillCalculator1() {
  const { units, setUnits, bill, calculate } = useEBBill();

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>⚡ EB Bill Calculator</h1>

      <input
        type="number"
        placeholder="Units eg: 250"
        value={units}
        onChange={(e) => setUnits(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />
      <br /><br />
      <button onClick={calculate}>Calculate Bill</button>

      {bill && (
        <div>
          <p>Units: {units}</p>
          <p>Rate per Unit: ₹{bill.rate}</p>
          <h2 style={{ color: "red" }}>Total Bill: ₹{bill.total}</h2>
        </div>
      )}
    </div>
  );
}
export default EBBillCalculator1;