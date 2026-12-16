import React from "react";
const PropsArrowFunction=(Props)=>{
    return(
    <>
    <h2>Product Details</h2>
    <p>Name : {Props.name}</p>
    <p>Price : {Props.price}</p>
    <p>Category : {Props.category}</p>
    </>
    )
}
export default PropsArrowFunction