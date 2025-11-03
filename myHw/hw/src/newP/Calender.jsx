import { useState } from 'react'
import "./Calendar.css"
export const Calendar = ({ basicCalender}) => {

    return <>
        <h1>לוח שנה של {basicCalender.style.n}</h1>
        <div className='basicCalender' style={{ color:basicCalender.style.l}}>
            {
                basicCalender.Month.map(month => {
                    return <> <div className='month' style={{ backgroundColor:basicCalender.style.c}}>
                        <h1>{month.name}</h1>{
                            Array.from({ length: month.Days[0].dayOfweak - 1 }, () => {
                                {
                                    return <div className="day"></div>
                                }
                            })
                        }
                        {month.Days.map(day => {
                            return <div className='day'>
                                <h2>{day.date}</h2>
                                {day.events.map(events => {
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
                            Array.from({ length: 7 - month.Days[month.Days.length - 1].dayOfweak }, () => {
                                {
                                    return <div className="day"></div>
                                }
                            })
                        }
                    </div>
                    </>
                })
            }
        </div>
    </>
}