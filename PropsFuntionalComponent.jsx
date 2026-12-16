import React from "react";

function PropsFunctionalComponent(Props){
    return(
        <>
        <h2>Student Details</h2> 
        
        
        <p>Name : {Props.name}</p>
        <p>Age : {Props.age}</p>
        <p>Course : {Props.Course}</p>
        </>
    )

}
export default PropsFunctionalComponent