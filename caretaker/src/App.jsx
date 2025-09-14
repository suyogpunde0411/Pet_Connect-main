import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './components/CaretakerLogin'
import Signup from './components/CaretakerSignUp'
import Navbar from './components/Navbar'
import { CaretakerData } from './Context/CaretakerContext'
import CaretakerApplicationForm from './components/CaretakerApplicationForm';


const App = () => {
  
  
  return (
    <div>
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/apply' element={<CaretakerApplicationForm />} />
        
      </Routes>

    </div>
    
  )
}

export default App
