import { useState } from "react"
import axios from "axios"
function AxiosLoginG(){
    const[mail,setMail]=useState('')
    function handleSubmit(e){
        e.preventDefault()
        let EData={
            mail:mail
        }
        axios.get('https://jsonplaceholder.typicode.com/posts',EData)
             .then((response)=>{
                console.log(response.data)
             })
        
    }
    return(
        <>
        <form action="" onSubmit={handleSubmit}>
            <input type="email" value={mail} onChange={(e)=>setMail(e.target.value)} />
            <button type="submit">Login</button>
        </form>
        </>
    )
}
export default AxiosLoginG