import React, {useState} from "react";

function Grade(){
 const [mark, setMark]=useState(0);
 const [grade, setGrade]=useState("");

 function calculatedGrade(){
 if(mark>=90 && mark<=100){
 setGrade("Grade A");
 }
 else if(mark>=80){
 setGrade("Grade B");
 }
 else if(mark>=70){
 setGrade("Grade C");
 }
 else if(mark>=60){
 setGrade("Grade D");
 }
 else if(mark>=35){
 setGrade("Grade E");
 }
 else if(mark>=0){
 setGrade("Fail");
 }
 else{
 setGrade("Invalid Mark")
 }
 }

 return(
 <>
 <h2>Student Grade System</h2>

 <input type="number" value={mark}
 onChange={(e)=>setMark(Number(e.target.value))}/>

 <button onClick={calculatedGrade}>Calculate Grade</button>

 <h3>{grade}</h3>
 </>
 )
}

export default Grade