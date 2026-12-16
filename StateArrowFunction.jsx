import React,{useState} from "react";

const StateArrowFunction=()=>{
    const[name, setName]=useState("Sivaranjani");
    
    return(
        <>
        <h3>Name : {name}</h3>
        <button onClick={()=>setName("Sivaranjani S-Learning in web developer")}>Change Name</button>
        </>
    )
}
export default StateArrowFunction