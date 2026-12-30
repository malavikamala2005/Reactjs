import { useState } from "react";

function useEBBill() {
  const [units, setUnits] = useState("");
  const [bill, setBill] = useState(null);

  const calculate = () => {
    const u = Number(units);
    if (!u) return alert("Units podu !");

    let rate = 0;
    if (u <= 100) rate = "Free";       // 100 units free
    else if (u <= 200) rate = 2.5;  // 101 - 200
    else if (u <= 500) rate = 4;    // 201 - 500
    else rate = 6;                  // 500 ku mela

    const total = u * rate;
    setBill({ rate, total });
  };

  return { units, setUnits, bill, calculate };
}
export default useEBBill;