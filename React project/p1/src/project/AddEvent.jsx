import { useRef, useState } from "react" 




export const AddEvent = ({basicCalender,setBasicCalender,save}) => {
    const [thisM,setThisM] = useState()
    const [thisD,setThisD] = useState()
    const newTypeEventRef=useRef()
    const newTextEventRef=useRef()



   
const selectM=(e)=>{
    setThisM(e.target.value)
}


const AddEvent=()=>{
const calMonth=[...basicCalender.Months]
const calDays=[...calMonth[thisM].Days]
const calEvents=[...calDays[thisD].calEvents]
calEvents.push ({type :newTypeEventRef.current.value,text: newTextEventRef.current.value})
calDays[thisD].events = calEvents
calMonth[thisM].Days = calDays
setBasicCalender({...basicCalender,Months:calMonth}) 

const str=JSON.stringify(basicCalender)
 localStorage.setItem(save, str)
}

     return <>
     <div>
    <select onChange={event => setThisM(event.current.value)}>
    <option value="">בחר חודש</option>
    {
      basicCalender.Months.map((month,i)=><option value={i}>{month.name} </option>)
    }
    </select>

     {/* <select onChange={event => setThisD(event.current.value)}></select> */}
    {/* //<option value="">בחר יום</option> */}
    {
     basicCalender.Months[thisM].Days.map((day,i)=><option value={i}>{day.name} </option>)
    }
</div>

   {/* <select onChange={selectM}> 
    <option value="">בחר חודש</option>
{
     basicCalender.Months.map((month,i)=><option value={i}><option value="'בחר יום'"></option> {month.name} </option>)
}
   </select>
   <option value="">בחר יום</option>
   {
    thisM?
    <select>
        {
            basicCalender.Months[thisM].Days.map((day,i) =><option>{day.name}</option>)
            <input type="text" placeholder="הוסף ארוע" ref={newTextEventRef} />
            <input type="text" placeholder="הוסף סמל" ref={newTypeEventRef} />
            
       }
    </select> 
:
null    

}*/}
{/* <div style={{backgroundColor:color}}></div>
<h1>""</h1> */}
 <input type="text" placeholder="הוסף ארוע" ref={newTextEventRef} ></input>
<input type="text" placeholder="הוסף סמל" ref={newTypeEventRef}></input>
<button onClick={AddEvent}>➕</button>
<button onClick={()=>save()}>➕</button>

</>}

