import React, { useState } from "react";

function Inline(){
    const [color,setColor]=useState("blue");
    return(
        <>
        <div>
            <h1 style={{color:color,fontSize:"30px"}}>Welcome to malavika</h1>

            <button style={{backgroundColor:"green",color:"white",padding:"10px"}}
                onClick={()=>setColor("pink")}>
                Change Color
                </button>
        </div>
        </>
    )
}
export default Inline