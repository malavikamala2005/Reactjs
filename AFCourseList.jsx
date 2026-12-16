import React from "react";

const AFCourseList=()=>{
    const course=[
        {id:1,name:"Java"},
        {id:2,name:"Python"},
        {id:3,name:"React Js"},
        {id:4,name:"Java Script"},
        {id:5,name:"HTML"},
        {id:6,name:"CSS"},
        {id:7,name:"C"},
        {id:8,name:"C++"},
    ]

    return(
        <>

        <h3>Course List</h3>
        <ul>
            {
                course.map((course)=>
                <li key={course.id}>
                    {course.name}
                </li>)
            }
            
        </ul>
        </>
    )

    }
export default AFCourseList