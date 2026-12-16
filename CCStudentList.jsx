import React from "react";

class CCStudentList extends React.Component{
    constructor(props){
        super(props)
        this.state={
            student:[
                {id:1,name:"malavika"},
                {id:2,name:"mala"},
                {id:3,name:"ranjani"},
                {id:4,name:"sivaranjani"},
                {id:5,name:"sarananan"},
                {id:6,name:"sarathi"},
            ]
        }
    }
    render(){
        return(
            <>
            <h3>Student List</h3>
            <ul>
                {
                    this.state.student.map((student)=>(
                        <li key={student.id}>{student.name}</li>
                    ))
                }
            </ul>
            </>
        )
    }
}
export default CCStudentList