import React, { useState } from "react";

function LoanCalculator() {
  const [loan, setLoan] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [emi, setEmi] = useState("");
  const [totalInterest, setTotalInterest] = useState("");
  const [totalPayment, setTotalPayment] = useState("");

  function handleCalculate() {
    let P = Number(loan);
    let r = Number(rate) / 12 / 100;
    let n = Number(years) * 12;

    let emiValue = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    let totalPay = emiValue * n;
    let interest = totalPay - P;

    setEmi(emiValue.toFixed(2));
    setTotalInterest(interest.toFixed(2));
    setTotalPayment(totalPay.toFixed(2));
  }

  function handleClear() {
    setLoan("");
    setRate("");
    setYears("");
    setEmi("");
    setTotalInterest("");
    setTotalPayment("");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Loan Calculator</h2>

        <label style={styles.label}>Loan Amount</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex:  0"
          value={loan}
          onChange={(e) => setLoan(e.target.value)}
        />

        <label style={styles.label}>Interest Rate (%)</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 0"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label style={styles.label}>Loan Tenure (Years)</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 0"
          value={years}
          onChange={(e) => setYears(e.target.value)}
        />

        <div style={styles.btnGroup}>
          <button style={styles.btnCalc} onClick={handleCalculate}>
            Calculate
          </button>
          <button style={styles.btnClear} onClick={handleClear}>
            Clear
          </button>
        </div>

        {emi && (
          <div style={styles.result}>
            <h3>Monthly EMI: Rs. {emi}</h3>
            <p>Total Interest: Rs. {totalInterest}</p>
            <p>Total Payment: Rs. {totalPayment}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// CSS  coding
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
    fontFamily: "Arial",
  },
  card: {
    backgroundColor: "#fff8e1",
    border: "2px solid #ff9800",
    borderRadius: "15px",
    padding: "30px",
    width: "330px",
    textAlign: "center",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
  },
  title: { color: "#ff9800", marginBottom: "20px" },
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
    backgroundColor: "#ff9800",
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

export default LoanCalculator;