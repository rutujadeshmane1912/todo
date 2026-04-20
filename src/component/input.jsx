import React from "react";
 const Input = ({data, setInputdata})=>{
    return(


        <>
        <input type="text"  value={data}  onChange={(e) => setInputdata(e.target.value)}   />
        </>
    )
 }
 export default Input