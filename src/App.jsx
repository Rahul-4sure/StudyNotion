import './App.css'
import NavBar from './Components/NavBar'
import { Routes,Route } from 'react-router-dom'
import Home from './Components/Pages/Home'
import Login from './Components/Pages/Login'
import Signup from './Components/Pages/Signup'
import Dashboard from './Components/Pages/Dashboard'
import { useState } from 'react'
import About from './Components/Pages/About'
import Contact from './Components/Pages/Contact'

function App() {

  const[logincheck,setloginCheck] = useState(false);

  return (
   <div>

      <NavBar/>

      <Routes>
        <Route path='/' element ={<Home/>} />
        <Route path='/Login' element ={<Login/>} />
        <Route path='/Signup' element ={<Signup/>} />
        <Route path='/Dashboard' element ={<Dashboard/>}/>
        <Route path='/About' element ={<About/>} />
        <Route path='/Contact' element ={<Contact/>} />

      </Routes>

    
   </div>
  )
}

export default App
