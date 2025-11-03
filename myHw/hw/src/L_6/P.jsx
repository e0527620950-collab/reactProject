import {addP} from "./addP"
import { useState } from 'react'


const product=({ product }) => {
    const { desc, price,img}=product

    return <>
    <p>{img}{img}{img}{img}{img}{img}</p>
    <p>{desc}</p>
    <p>price{price}</p>
    <p>{img}{img}{img}{img}{img}{img}</p>
</>}



export const products=()=>{

    const [list , setList] = useState([
          { desc: 'לחם', price: 7, img: '🍞' },
        { desc: 'חלב', price: 7.1, img: '🥛' },
        { desc: 'גבינה צהובה', price: 30, img: '🧀' },
        { desc: 'שוקולד ציפס', price: 12, img: '🍫' },
        { desc: 'סוכריה', price: 2, img: '🍬' }
    ])

    const addProd = (p) =>{
        setList([...list, p])
        console.log(list);
    }




    return<>
    <addProd add={addProd}></addProd>
   
   { list.map(n=> <product ></product>)}
    </>

}

