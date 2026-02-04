import { useState } from "react"
import axios from 'axios'

function AxiosLogin(){
const[mail,setMail]=useState('')
function handleSubmit(e){
    e.preventDefault()
    let userData={
        mail:mail
    }
    axios.post('https://jsonplaceholder.typicode.com/posts',userData)
         .then((response)=>{
            console.log(response.data)
         })

}
    return(
        <>
        <form onSubmit={handleSubmit}>
            <input type="email" value={mail} onChange={(e)=>setMail(e.target.value)} />
            <button type="submit">Login</button>

        </form>
        </>
    )
}
export default AxiosLogin