import { useParams } from "react-router"


export const Details = () => {
   let {descrip,price,img}=useParams()

   return<>

   <h1>details</h1>
    <p>{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}</p>
        <p>{descrip}</p>
        <p>מחיר: {price}</p>
    <p>{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}{img}</p>

    </>
}