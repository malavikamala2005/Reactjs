import React from "react";

function FCStudentDetails(){
    const Student = ["Malavika","sivaranjani","saravanan","sarathi","vinothkumar","suriya"]
    return(
        <>
        <h3>Student List</h3>

        <ol>
            {
               Student.map((Student,index)=>(
                <li key={index}>{Student}</li>
               ))
            }
        </ol>
        <ul>
            {
                Student.map((Student,index)=>(
                    <li key={index}>{Student}</li>
                ))
            }
        </ul>
        <select>
            <option>Please select the Student Name</option>
            {
                 Student.map((Student,index)=>(
                    <option key={index} value={Student}>{Student}</option>
                 ))
             }
        </select>
        </>
    )
}
export default FCStudentDetails