import React, { useState } from "react";

function SalaryCalculator() {
  const [salary, setSalary] = useState("");
  const [monthly, setMonthly] = useState("");
  const [weekly, setWeekly] = useState("");

  function handleCalculate() {
    setMonthly((salary / 12).toFixed(0));
    setWeekly((salary / 52).toFixed(0));
  }

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h2 style={styles.title}>Salary Calculator</h2>

        <label style={styles.label}>Yearly Salary</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 0"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />
        <br /><br />

        <button style={styles.btn} onClick={handleCalculate}>
          Calculate
        </button>

        {monthly && (
          <div style={styles.result}>
            <p>Yearly : Rs. {salary}</p>
            <p>Monthly : Rs. {monthly}</p>
            <p>Weekly : Rs. {weekly}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// CSS  coding
const styles = {
  bg: {
    
    display: "flex",
    justifyContent: "center",
    fontFamily: "Arial",
    marginTop: "50px",
  },
  card: {
    backgroundColor: "#ffe0f0", 
    padding: "30px",
    border: "2px solid #ff4da6",
    borderRadius: "15px",
    width: "300px",
    textAlign: "center",
  },
  title: {
    color: "#ff4da6",
  },
  label: {
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ff4da6",
    marginTop: "5px",
    backgroundColor: "white",
    boxSizing: "border-box",
  },
  btn: {
    backgroundColor: "#ff4da6",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
  result: {
    backgroundColor: "white", 
    padding: "10px",
    borderRadius: "8px",
    marginTop: "15px",
    textAlign: "left",
  },
};

export default SalaryCalculator;
