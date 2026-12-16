import React, { useState } from "react";
function JavaScriptObjectCSS(){

    const[background,setbackground]=useState("red");

    const headingStyle={
        color:"green",
        background:background,
        FontSize:"30px",
        padding:"20px",
        textAlign:"center"

    }
    return(
        <>
        <div>
            <h4 style={headingStyle}>Welcome to family function all family member</h4>
            <button onClick={()=>setbackground("lightgreen")}>Change Background</button>
        </div>
        </>
    )
}
export default JavaScriptObjectCSS