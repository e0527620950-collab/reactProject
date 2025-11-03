import { useState } from "react";


export const Form=({myName,setBackgroundColor,setFontColor,setFlag})=>{
const [curentName,setCurentName]=useState("")
const add=()=>{
  if(curentName!=""){
   myName(curentName)
   setFlag(true)
  }
}
 
return<>
<h1>הכנס שם</h1>
<input type="text" onBlur={(e)=>{setCurentName(e.target.value)
            // window.localStorage.setItem("name",(e.target.value))
          
}}></input>
<h1>בחר צבע רקע</h1>
<input type="color" onBlur={(e)=>{setBackgroundColor(e.target.value)}}></input>
<h1>בחר צבע לאותיות</h1>
<input type="color"
  onBlur={(e)=>{setFontColor(e.target.value)}}></input>
<button onClick={()=>add()}>שמור שינויים</button>
</> 
}