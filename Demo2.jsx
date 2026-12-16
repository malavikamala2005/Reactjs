import React, { useState } from "react";

function Demo2(){
 const [course, setCourse]=useState("")

 function handleChange(event){
 setCourse(event.target.value)
 }

 return(
 <>
 <h2>Select Course</h2>

 <select onChange={handleChange}>
 <option value="">Select Course</option>
 <option value="JavaScript">JavaScript</option>
 <option value="Java">Java</option>
 <option value="Python">Python</option>
 <option value="AI">AI</option>
 </select>

 <h2>Selected Course : {course}</h2>
 </>
 )
}
export default Demo2