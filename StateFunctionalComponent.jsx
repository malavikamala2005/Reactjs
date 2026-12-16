import React,{useState} from "react";

function StateFunctionalComponent(){
    const [count, setCount]=useState(0)

    return(
        <>
        <h1>Count Value-{count}</h1>

        <p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
            <button onClick={()=>setCount(0)}>Reset</button>
        </p>
        </>
    )

}
export default StateFunctionalComponent