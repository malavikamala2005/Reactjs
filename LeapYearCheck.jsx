import React, { useState } from "react";

function LeapYearCheck(){
    const[year,setYear]=useState(2026);
    const[result,setResult]=useState("")
       function checkLeapYear(){
        setResult(year%4==0 ? "LeapYear":"Not a Leap Year")
       // const isLeapYear=year%4==0
       // setResult(isLeapYear ? "LeapYear":"Not a Leap Year")
       }
    return(
        <>
        <h2>Leap Year Checker</h2>
        <input type="number" value={year}
        onChange={(e)=>setYear(Number(e.target.value))}/>
        <button onClick={checkLeapYear}>Check Year</button>
        <h3>{result}</h3>
        </>
    )

}
export default LeapYearCheck