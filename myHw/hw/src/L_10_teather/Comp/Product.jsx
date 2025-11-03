import { useState } from 'react'
import { useNavigate } from 'react-router'


export const Products = () => {

  const [list, setList] = useState([
        { descrip: 'לחם', price: 7, img: '🍞' },
        { descrip: 'חלב', price: 7.1, img: '🥛' },
        { descrip: 'גבינה צהובה', price: 30, img: '🧀' },
        { descrip: 'שוקולד ציפס', price: 12, img: '🍫' },
        { descrip: 'סוכריה', price: 2, img: '🍬' }
    ])

  let nav=useNavigate()

const show=(p)=>{
        nav(`/details/${p.descrip}/${p.price}/${p.img}`)
}

return<>
 {list.map(p=>
    <>
<p>{p.descrip}{p.price}</p>
<button onClick={()=>show(p)}>show details</button>
</>

 )}
</>
    }