import { useState } from "react"
import { Details } from "./Details"
import { inputName } from "./inputName"
import { SelectCity } from "./SelectCountry"
import {select} from "./select"
import {SelectCountry } from "./SelectCountry"


export const Main=()=>{
    const [name,setName]=useState('אנונימית')
    const [SelectCity,setSelectCity]=useState()
    const [SelectCountry,setSelectCountry]=useState()

    const chackName = (value) =>{
        if(value.length>1){
            setName(value)
        }
    }



const dictionary = {
       ישראל: ['ירושלים', 'ירוחם', 'בית שמש', 'דימונה', 'טבריה', 'דלתון'],
        ארהב: ['ניו יורק', 'ניו גרסי', 'לייקווד', 'בולטימור', 'מיאמי'],
        צרפת: ['בורדו', 'וורסי', 'פריז', 'ניס'],
       שוויץ: ['ציריך', 'ארוזה', 'סנט מוריץ'],
      אנגליה: ['לונדון', 'מנשסטר', 'גייטסהד']
}

    const countries = Object.keys(dictionary)
    const cities = dictionary[SelectCountry]

    
    return <>
      
        {name === 'אנונימי' && <inputName set={chackName}></inputName>}
        {/* בחירת ארץ */}
        {name !== 'אנונימי' && !SelectedCountry && <Select></Select>}
        {/* בחירת עיר */}
        {/* {selectedCountry && !selectedCity && <SelectCity list={cities} setCity={setSelectedCity}></SelectCity>} */}
        {SelectedCountry && !selectedCity && <Select></Select>}
        {/* פרטים - שלום פלוני, אתה גם בעיר, ארץ */}
        {selectedCity && <Details name={name} city={selectedCity} country={SelectedCountry}></Details>}
    </>
}


