export const inputNum =({set}) =>{
    return<>
    <h1>name</h1>
    <input placeholder="input num" onBlur={(e)=>set(e.target.value)}></input>
    </>
}