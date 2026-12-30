import { useState } from "react";

function GramtoPavan() {
  const [gram, setGram] = useState("");
  const [price, setPrice] = useState("");
  const [result, setResult] = useState(null);

  const convert = () => {
    if (gram === "") return alert("Gram fill pannu ma!");

    const g = Number(gram);
    const pavan = g / 8;
    const fullPavan = Math.floor(pavan);
    const balanceGram = g % 8;
    const totalPrice = price ? g * Number(price) : 0;

    setResult({ pavan, fullPavan, balanceGram, totalPrice });
  };

  return (
    <div className="container p-4">
      <div className="card mx-auto p-4 shadow text-center" style={{maxWidth:'500px', backgroundColor:'#fff8e1'}}>
        <h2>🪙 Gram to Pavan Converter</h2>
        <p>Gold Weight Converter ✨ 1 Pavan = 8 Gram</p>

        <input type="number" className="form-control my-2" placeholder="Gold Gram (eg: 16)"
               value={gram} onChange={(e) => setGram(e.target.value)} />

        <input type="number" className="form-control my-2" placeholder="1 Gram Gold Price ₹ (optional, eg: 7500)"
               value={price} onChange={(e) => setPrice(e.target.value)} />

        <button className="btn btn-warning btn-lg mt-2" onClick={convert}>
          Convert to Pavan 🪙
        </button>

        {result && (
          <div className="alert alert-warning mt-4">
            <h4>{gram} Gram = {result.pavan} Pavan</h4>
            <p><b>{result.fullPavan} Pavan</b> + <b>{result.balanceGram} Gram</b></p>
            {result.totalPrice > 0 && (
              <h3>💰 Total Price: ₹{result.totalPrice.toLocaleString()}</h3>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
export default GramtoPavan;