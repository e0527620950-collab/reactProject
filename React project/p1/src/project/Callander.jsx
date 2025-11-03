import "./Callander.css"



export const Calander = ({basicCalender, name, backgroundColor, fontColor }) => {

    return <>    
        <div className="calendar" >
            {basicCalender.Months.map((m) => (
                <div className="month" data-name={m.name} key={m.name} style={{backgroundColor:backgroundColor}}>
                    <div className="month-title">{m.name}</div>
                    <div className="days-grid">
                        {Array.from({ length: m.Days[0].dayOfWeek - 1 }, () => {
                        { return <div className="day"></div> }
                    })}
                        {m.Days.map((day) => (
                            <div className="day" >
                                <div className="day-number">{day.name} {day.num}</div>
                                {day.events.map((event) => (
                                    <div className="event">
                                        {event.type} {event.text}
                                    </div>
                                ))}
                            </div>
                        ))}
                            {Array.from({ length:7-(m.Days[m.Days.length-1].dayOfWeek ) }, () => {
                        { return <div className="day"></div> }
                    })}
                    </div>
                </div>
            ))}
        </div>
       </>




    















    // return <>
    //     <h1>calander</h1>
    //     <div className="date">
    //         {
    //             basicCalender.Months.map((m) => {
    //                 return <>
                    
    //                     <h1>{m.name}</h1>
    //                     <div className="months">
    //                       {  Array.from({length:m.Days[0].dayOfWeek-1},()=>{
    //                             {return <div className="days"></div>}
    //                         })}
    //                         {
    //                             m.Days.map((d) => {
    //                                 return <>
                                      
    //                                     <div className="days"> <h5>{d.name}</h5></div> 
                                        
    //                                 </>
    //                             })
    //                         }
    //                         {
    //                             m.Days.map((d) => {
    //                                 return <>
                                      
    //                                     <div className="days"> <h5>{d.name}</h5></div> 
                                        
    //                                 </>
    //                             })
    //                         }
    //                     </div>
    //                 </>
    //             })
    //         }
    //     </div>
    // </>
}