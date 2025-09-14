import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import AdminLogin from './components/LoginAdmin'
import { Toaster } from 'react-hot-toast'
import { AdminData } from './context/AdminContext'
import NavbarAdmin from './components/Navbar'
import Sidebar from './Pages/Sidebar'
import PetList from './Pages/PetList'
import ManageUsers from './Pages/ManageUsers'

const App = () => {
  const { isAuthAdmin } = AdminData();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-cyan-50">
      <Toaster position="top-center" reverseOrder={false} />
      <NavbarAdmin />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<AdminLogin />} />
        <Route path='/manage-users' element={<ManageUsers />} />

        <Route path='/options' element={
          <>
            {isAuthAdmin ? (
              <>
                <Sidebar />
                <div className="p-6">
                  <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-8 text-center">
                    <div className="text-teal-500 text-5xl mb-4">🐾</div>
                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">Welcome to PetConnect Admin Dashboard</h2>
                    <p className="text-gray-600 mb-6">Select an option from the menu above to manage your pet platform.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                      <button onClick={() => window.location.href = '/pet-list'} 
                        className="p-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg hover:from-teal-500 hover:to-cyan-600 transition duration-300">
                        View Pet List
                      </button>
                      <button
                        onClick={() => window.location.href = '/manage-users'} 
                        className="p-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg hover:from-teal-500 hover:to-cyan-600 transition duration-300">
                        Manage Users
                      </button>
                      <button 
                        className="p-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg hover:from-teal-500 hover:to-cyan-600 transition duration-300">
                        Pets Sold
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <AdminLogin />
            )}
          </>
        } />
        <Route path='/pet-list' element={<PetList />} />
      </Routes>
    </div>
  )
}

export default App