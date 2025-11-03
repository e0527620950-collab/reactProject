import { useState } from 'react'
import { Main } from "./Main"
import "./Callander.css"



export const newCallander = ({ basCallender, name, backgroundColor, fontColor }) => {

    return <>

        <h1>{basCallender.style.nn}</h1>
        <div className="calendar" style={{ color: basCallender.style.ll }}>
            {
                basCallender.Month.map(m => {
                    return <> <div className='month' style={{ backgroundColor: basCallender.style.c }}>
                        <h1>{m.name}</h1>{
                            Array.from({ length: m.Days[0].dayOfweak - 1 }, () => {
                                {
                                    return <div className="day"></div>
                                }
                            })
                        }
                    </div>

                        {m.Days.map(d => {
                            return <div className='day'>
                                <h2>{d.date}</h2>
                                {d.events.map(events => {
                                    return <>
                                        <div className='event'>
                                            <p>{events.type}</p>
                                            <p>{events.text}</p>
                                        </div>
                                    </>

                                })}

                            </div>
                        })}
                        {
                            Array.from({ length: 7 - m.Days[m.Days.length - 1].dayOfweak }, () => {
                                {
                                    return <div className="day"></div>
                                }
                            })
                        }
                    </>
                })
            }
    </div >

    
     </>
}