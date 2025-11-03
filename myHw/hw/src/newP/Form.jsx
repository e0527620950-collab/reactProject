export const Form = ({basicCalender, setName, setColor, setLcolor,create }) => {
    return <>
        <div className="form" style={{ backgroundColor:basicCalender.style.c}}>
            <input type="text" placeholder="לוח שנה של" onBlur={(e) => { setName(e.target.value) }}></input>
            <input type="color" onBlur={(e) => { setColor(e.target.value) }} />
            <input type="color" onBlur={(e) => { setLcolor(e.target.value) }} />
            <button onClick={create}>צור</button>
        </div>
    </>
}
