import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import Navbar from './components/Navbar'
import SellPets from './components/SellPets'
import { UserData } from './Context/UserContext'
import BuyPets from './Pages/BuyPets'
import PetDetails from './Pages/PetDetails'
import UserProfile from './Pages/UserProfile'
import AboutUs from './components/AboutUs'
import Contact from './components/Contact'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsOfService from './components/TermsOfService'
import ScrollToTop from './components/ScrollToTop'
import ViewPet from './Pages/ViewPet'

const App = () => {
  const { isAuth } = UserData();

  return (
    <div>
      <ScrollToTop />
      <Toaster position="top-center" reverseOrder={false} />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/sell-pet' element={isAuth?(<SellPets/>):(<Login/>)} />
        <Route path='/buy-pet' element={isAuth?(<BuyPets/>):(<Login/>)} />
        <Route path="/pet-details/:petId" element={<PetDetails />} />
        <Route path="/view-pet/:petId" element={<ViewPet />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
      </Routes>
    </div>
  )
}

export default App