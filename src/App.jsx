import React from 'react'
import Navbar from './Navbar/Navbar'
import { Routes,Route, Outlet } from 'react-router-dom'
import Home from './Home/Home'
import LovedByCustomers from './lovedby/Lovedby'
import Footer from './Home/Footer'

const App = () => {
  return (
   <>

    <Navbar />
  

   <Routes>
    <Route path='/' element={<Home />} />
   
  
   </Routes>
   <Footer />
   
   </>
  )
}

export default App