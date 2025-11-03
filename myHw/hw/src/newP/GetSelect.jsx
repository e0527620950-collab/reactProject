export const GetSelect = ({ setFlag,setBasicCalendar }) => {

    const get=(na)=>{
        setBasicCalendar(JSON.parse(localStorage.getItem(na)))
        setFlag(true)
    }

    return <>
        <div className="form">
            <select onChange={(e)=> get(e.target.value)}>
                <option>בחר לוח שנה</option>
        {Object.keys(localStorage).map(key =>{
            return <option value={key}>{JSON.parse(localStorage.getItem(key)).style.n}</option>})
        }</select>
        </div>
    </>
}
