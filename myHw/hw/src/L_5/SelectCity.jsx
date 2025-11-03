export const selectedCity =({list,setCity})=>{
    return<>
    <h2>בחר עיר</h2>
    <select onChange={(e)=>(e.target.value)}>
        <option selected disabled>בחר עיר</option>
        {list.map((c,i)=><option key={i}>{c}</option>)}
    </select>
    </>
}