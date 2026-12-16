import React,{useState} from "react";

function PassorFail(){
    const [mark,setMark]=useState(0)
    const[result,setResult]=useState("")
      function checkResult(){
       if(mark>=35){
        setResult("pass")
        }
        else{
            setResult("Fail")
        }
      }
    return(
        <>
        <div>
        <h2>Student Pass or Fail</h2>
        <input type="number" value={mark}
        onChange={(e)=>setMark(Number(e.target.value))}/>
        <button onClick={checkResult}>Check Result</button>
        <h3>{result}</h3>
        </div>


        </>
    )
}
export default PassorFail