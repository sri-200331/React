import { useState } from 'react'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom'
import Home from './Pages/Home.'
import Login from './Pages/Login'
import './App.css';


function App(){
  return(
    <>
    <BrowserRouter>
       <nav>
           <Link to={'/'}>Home</Link>
           <Link to={'/l'}>Login</Link>
       </nav>
      
    
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/l' element={<Login/>}/>
      </Routes>
    
    
    </BrowserRouter>
    </>
  )
}
export default App






















































