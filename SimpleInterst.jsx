import React, { useState } from "react";

function SimpleInterest() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [time, setTime] = useState("");
  const [interest, setInterest] = useState("");
  const [total, setTotal] = useState("");

  function handleCalculate() {
    let si = (principal * rate * time) / 100;//Formula
    setInterest(si.toFixed(2));
    setTotal((Number(principal) + si).toFixed(2));
  }

  function handleClear() {
    setPrincipal("");
    setRate("");
    setTime("");
    setInterest("");
    setTotal("");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Simple Interest Calculator</h2>

        <label style={styles.label}>Principal Amount</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 0"
          value={principal}
          onChange={(e) => setPrincipal(e.target.value)}
        />

        <label style={styles.label}>Rate (%)</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 0"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label style={styles.label}>Time (Years)</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 2"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <div style={styles.btnGroup}>
          <button style={styles.btnCalc} onClick={handleCalculate}>
            Calculate
          </button>
          <button style={styles.btnClear} onClick={handleClear}>
            Clear
          </button>
        </div>

        {interest && (
          <div style={styles.result}>
            <h3>Interest: Rs. {interest}</h3>
            <h3>Total Amount: Rs. {total}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

// CSS coding
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },
  card: {
    backgroundColor: "#f0f8ff",
    border: "2px solid #007bff",
    borderRadius: "15px",
    padding: "30px",
    width: "330px",
    textAlign: "center",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
  },
  title: { color: "#007bff", marginBottom: "20px" },
  label: {
    display: "block",
    fontWeight: "bold",
    textAlign: "left",
    marginBottom: "5px",
    marginTop: "10px",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "16px",
    boxSizing: "border-box",
  },
  btnGroup: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  },
  btnCalc: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
  btnClear: {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },
  result: {
    backgroundColor: "#d4edda",
    padding: "10px",
    borderRadius: "8px",
    marginTop: "20px",
  },
};

export default SimpleInterest;