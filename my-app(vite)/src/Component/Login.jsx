import { useState } from "react"

function Login(){
    const [name,setName]=useState('')
    const[mail,setMail]=useState('')
    const[pass,setPass]=useState()
    function handleClick(e){
        e.preventDefault()
        alert('you are login')
    }
    return(
        <>
        <form >
            <label >Name</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
            <label >Email</label>
            <input type="text" value={mail} onChange={(e)=>setMail(e.target.value)} />
            <label>Password</label>
            <input type="number" value={pass} onChange={(e)=>setPass(e.target.value)} />
            <button type="submit" onClick={handleClick}>submit</button>
        </form>
        </>
    )
}
export default Login