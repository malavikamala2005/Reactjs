import React, { useState }  from "react";
function Evenorodd(){
    const[number,setNumber]=useState(0)
    const[result,setResult]=useState("")
         
    function checkNumber(){
        if(number%2==0){
            setResult("Even Number")
        }
        if(number%2!==0){
            setResult("Odd Number")
        }
    }
    return(
        <>
        <div>
            <h2>Even or Odd Number</h2>
            <input type="number" value={number} 
            onChange={(e)=>setNumber(e.target.value)}/>
            <button onClick={checkNumber}>Check</button>
            <h3>{result} </h3>
        </div>
        </>
    )
}
export default Evenorodd