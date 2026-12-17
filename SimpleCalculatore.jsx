import React, { useState } from "react";

function SimpleCalculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  function handleAdd() {
    setResult(Number(num1) + Number(num2));
  }
  function handleSub() {
    setResult(Number(num1) - Number(num2));
  }
  function handleMultiply() {
    setResult(Number(num1) * Number(num2));
  }
  function handleDivide() {
    setResult((Number(num1) / Number(num2)).toFixed(2));
  }
  function handlePower() {
    setResult(Math.pow(Number(num1), Number(num2)));
  }
  function handleClear() {
    setNum1("");
    setNum2("");
    setResult("");
  }

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h2 style={styles.title}>Simple Calculator</h2>

        <label style={styles.label}>First Number</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 10"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <br /><br />

        <label style={styles.label}>Second Number</label>
        <input
          style={styles.input}
          type="number"
          placeholder="Ex: 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
        <br /><br />

        <div style={styles.btnGroup}>
          <button style={styles.btn} onClick={handleAdd}>+ Add</button>
          <button style={styles.btn} onClick={handleSub}>- Sub</button>
          <button style={styles.btn} onClick={handleMultiply}>× Multiply</button>
          <button style={styles.btn} onClick={handleDivide}>÷ Divide</button>
          <button style={styles.btn} onClick={handlePower}>^ Power</button>
          <button style={styles.btnClear} onClick={handleClear}>Clear</button>
        </div>

        {result !== "" && (
          <div style={styles.result}>
            <h3>Result : {result}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

// CSS - coding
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
    width: "320px",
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
  btnGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
  },
  btn: {
    backgroundColor: "#ff4da6",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  btnClear: {
    backgroundColor: "white",
    color: "black",
    border: "1px solid black",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  result: {
    backgroundColor: "white",
    padding: "10px",
    borderRadius: "8px",
    marginTop: "15px",
  },
};

export default SimpleCalculator