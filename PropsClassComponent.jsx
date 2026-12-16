import React from "react";

class PropsClassComponent extends React.Component{
    render(){
        return(
            <>
            <h2>Employee Details</h2>
            
            <p>ID : {this.props.id}</p>
            <p>Name : {this.props.name}</p>
            <p>City : {this.props.city}</p>
            <p>Salary : {this.props.salary}</p>
            </>
        )
    }
}
export default PropsClassComponent                      