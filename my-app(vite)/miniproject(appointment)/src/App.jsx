import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
import Doctor from './project/Doctor'
import Home from './project/Home'
import Bookappointment from './project/Bookappointment'
import Myappointment from './project/Myappointment'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    
      {/* <BrowserRouter>
      <Link to={'/home'}>Home</Link>
      <Link to={'/doc'}>Doctor</Link>
      <Link to={'/book'}>Bookappointment</Link>
      <Link to={'/my'}> Myappointment</Link>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/doc' element={<Doctor/>}/>
        <Route path='/book' element={<Bookappointment/>}/>
        <Route path='/my' element={<Myappointment/>}/>
      </Routes>
      
      </BrowserRouter> */}
    </>
  )
}

export default App
