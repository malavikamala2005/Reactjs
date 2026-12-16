import React, { useState } from "react";
import  "./External.css"; // ithu small 'css' la irukanum

function ExternalCSS() {
    const [name, setName] = useState("Malavika s");

    return (
        <div>
            <h1 className="heading">Welcome to {name}</h1>
            <button className="btn"
                onClick={() => setName(" Suriya")}>Change Name</button>
        </div>
    );
}
export default ExternalCSS;