import { useState } from "react"


function Myappointment(){
    const[appointment,setAppointment]=useState([
        {id:1,name:'poomani',doctor:'Dr.Thia'},
        {id:2,name:'bharathi',doctor:'Dr.Thanvi'},
        {id:3,name:'mani',doctor:'Dr.Aksh'}
    ])
    function handleClick(id){
            const remove=appointment.filter(item=>item.id !== id)
            setAppointment(remove)
    }
    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Cancel</th>
                </tr>
            </thead>
            <tbody>
                {appointment.map((a)=>(
                    <tr key={a.id}>
                        <td>{a.id}</td>
                        <td>{a.name}</td>
                        <td>{a.doctor}</td>
                        <td><button onClick={()=>handleClick(a.id)}>cancel</button></td>
                    </tr>
                ))}
            </tbody>
        </table>
        </>
    )
}
export default Myappointment