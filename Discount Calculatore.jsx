import { useState } from "react";

function DiscountCalculatore() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (price === "" || discount === "") return alert("Price & Discount fill pannu ma!");

    const p = Number(price);
    const d = Number(discount);

    const saveAmount = (p * d) / 100;
    const finalPrice = p - saveAmount;

    setResult({ saveAmount, finalPrice });
  };

  return (
    <div className="container p-4">
      <div className="card mx-auto p-4 shadow text-center" style={{maxWidth:'500px'}}>
        <h2>🏷️ Discount Calculator</h2>
        <p>Shopping Offer Price Kandupidi ma 🛍️</p>

        <input type="number" className="form-control my-2" placeholder="Original Price ₹ (eg: 1000)"
               value={price} onChange={(e) => setPrice(e.target.value)} />

        <input type="number" className="form-control my-2" placeholder="Discount % (eg: 20)"
               value={discount} onChange={(e) => setDiscount(e.target.value)} />

        <button className="btn btn-success btn-lg mt-2" onClick={calculate}>
          Calculate Discount 💰
        </button>

        {result && (
          <div className="alert alert-success mt-4">
            <p><b>Original Price:</b> <s>₹{price}</s></p>
            <p><b>Discount:</b> {discount}%</p>
            <p><b>You Save:</b> ₹{result.saveAmount.toFixed(2)} 🎉</p>
            <h3>💰 Final Price: ₹{result.finalPrice.toFixed(2)}</h3>
          </div>
        )}
      </div>
    </div>
  );
}
export default DiscountCalculatore;