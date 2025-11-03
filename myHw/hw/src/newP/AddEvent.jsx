import { useRef, useState } from "react"
import "./Calendar.css"
// import swal from 'sweetalert'

export const שddEvent = ({ basicCalender, setBasicCalender ,name}) => {
    const [thisM, setThisM] = useState(0)
    const [thisD, setThisD] = useState()
    const newEventTypeRef = useRef()
    const newEventTextRef = useRef()

    const addEvent = () => {
        const month = [...basicCalender.Month]
        const days = [...month[thisM].Days]
        const event = [...days[thisD].events]
        event.push({ type: newEventTypeRef.current.value, text: newEventTextRef.current.value })
        days[thisD].events = event
        month[thisM].Days = days
        setBasicCalender({ ...basicCalender, Month: month })
        
        const str=JSON.stringify(basicCalender)
        localStorage.setItem(name,str)
    // swal('מצוין!', `${newEventTextRef.current.value} נוסף בהצלחה!`, 'success')
        
    }

    return <>
        <div className="form">
            <select onChange={event => setThisM(event.target.value)}>
                <option value="">בחר חודש</option>
                {basicCalender.Month.map((mon, i) => 
                <option value={i}>{mon.name}</option>)}
            </select>

            <select onChange={event => setThisD(event.target.value)}>
            <option value="">בחר יום</option>
            {basicCalender.Month[thisM].Days.map((day, i) => <option value={i}>{day.date}</option>)}
            </select>
            <input type="text" placeholder="שם הארוע" ref={newEventTextRef} />
            <input type="text" placeholder="סמל הארוע" ref={newEventTypeRef} />
            <button onClick={addEvent}>הוספה</button>
        </div>
    </>
}
