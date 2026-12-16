import React,{useState} from "react";
import styles from"./ModulesCSS.module.css";
function CSSModules(){
    const [count,setCount]=useState(0);
    return(
        <>
        <div>
            <h4 className={styles.heading}>CSS Font Family In CSS INTERNAL,EXTERNAL,INLINE</h4>
            <h2>Count:{count}</h2>
            <button className={styles.button} onClick={()=>setCount(count+1)}>Increase</button>
        </div>
        </>
    )
}
export default CSSModules