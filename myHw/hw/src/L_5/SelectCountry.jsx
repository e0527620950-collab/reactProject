export const SelectCity=({countries,set}) =>{
    return<>
    <h2>בחר עיר</h2>
    <select onChange={(event)=>set(event.target.value)}></select>
    <option disabled selected>בחר ארץ</option>
   { countries.map((c,i)=>
    <option key={i}>{c}</option>)}
    </>
}