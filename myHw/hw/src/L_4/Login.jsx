import { useState } from 'react'
export const Login = ({enter})=>{

    
    const [pwd, setPwd] = useState()
    const [Email, setEmail] = useState()
 
    const send =()=>{
        // enter(Email,pwd)
        
        {<h1>Email</h1> 
    }

return<>
<h1>login</h1>
<label htmlFor='e'>mail</label>
<input id='e' placeholder="input mail"
 onBlur={(e)=> setEmail(e.target.value)}></input>
 <label htmlFor='e'>password</label>
<input id='e' placeholder="input pass word"
 onBlur={(e)=> setPwd(e.target.value)}></input>


 <button onClick={send}>הוסף</button>
</>

    }
}