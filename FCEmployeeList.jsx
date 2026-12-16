import React from "react";

function FCEmployeeList(){
    const employee=[
        {id:101,name:'malavika',department:'IT'},
        {id:101,name:'saravanan',department:'Farmer'},
        {id:101,name:'sarathi',department:'HouseWife'},
        {id:101,name:'sivaranjani',department:'HR'},
        {id:101,name:'vinothkumar',department:'HR'},
    ]
    return(
        <>
        <h3>Employee List</h3>
        {
        employee.map((emp)=>(
            <div key={emp.id}>
                <h3>Emp ID-{emp.id}</h3>
                <h2>Emp Name-{emp.name}</h2>
                <p>Emp Depatment-{emp.department}</p>
            </div>
        ))
        }
        </>
    )
}
export default FCEmployeeList