import { useState } from 'react'

export const R=({ add }) =>{

const [userName,setUser] = useState()
const [pwd,setPwd] = useState()
const [img,setIng] = useState("😉😉😉")
const [Email,setEmail] = useState()

const send =()=>{
    let user = {
        userName,
        pwd,
        img,
        Email
    }
    console.log(user);
    add(user)
}

return<>
<h1>register:</h1>
<label htmlFor='U'>שם המשתמש:</label>
<br></br>
<input id='U' placeholder="your name" onBlur={(e)=> setUser(e.target.value)}></input>
<br></br>

<label htmlFor='P'>סיסמה :</label>
<br></br>
<input id='P' placeholder="your password" onBlur={(e)=> setPwd(e.target.value)}></input>
<br></br>

<label htmlFor='M'>מייל :</label>
<br></br>
<input id='M' placeholder="your Email" onBlur={(e)=> setEmail(e.target.value)}></input>
<br></br>

<label htmlFor='I'>תמונה :</label>
<br></br>
<input id='I' placeholder="your img" onBlur={(e)=> setIng(e.target.value)}></input>
<br></br>


<button onClick={send}>click</button>
</>

}