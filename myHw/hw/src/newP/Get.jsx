export const Get = ({ setFlag, name, setName,setBasicCalendar }) => {

    const get=()=>{
        setBasicCalendar(JSON.parse(localStorage.getItem(name)))
        setFlag(true)
    }

    return <>
        <div className="form">
            <input type="text" placeholder="הכנס שם לוח שנה" onBlur={(e) => { setName(e.target.value) }}></input>
            <button onClick={get}>בחר</button>
        </div>
    </>
}