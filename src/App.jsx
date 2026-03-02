import React from 'react'
import Navbar from './Navbar/Navbar'
import { Routes,Route, Outlet } from 'react-router-dom'
import Home from './Home/Home'
import LovedByCustomers from './lovedby/Lovedby'
import Footer from './Home/Footer'
import CollectionPage from './Home/CollectionPage'

const App = () => {
  const NewLaunches = () => <h1 className="p-10 text-2xl">New Launches</h1>;
const Gheesutra = () => <h1 className="p-10 text-2xl">Gheesutra Collection</h1>;
const Bestsellers = () => <h1 className="p-10 text-2xl">Bestsellers</h1>;
const FaceLip = () => <h1 className="p-10 text-2xl">Face & Lip</h1>;
const BodyHair = () => <h1 className="p-10 text-2xl">Body & Hair</h1>;
const Gifts = () => <h1 className="p-10 text-2xl">Gifts & Combos</h1>;
const Concern = () => <h1 className="p-10 text-2xl">Shop By Concern</h1>;
const SkinType = () => <h1 className="p-10 text-2xl">Shop By Skin Type</h1>;
const Wellness = () => <h1 className="p-10 text-2xl">Wellness</h1>;

  return (
   <>

    <Navbar />
  

   <Routes>
      <Route path="/" element={<Home />} />
        {/* <Route path="/new-launches" element={<CollectionPage />} />
        <Route path="/gheesutra" element={<CollectionPage />} />
        <Route path="/bestsellers" element={<CollectionPage />} />
        <Route path="/face-lip" element={<CollectionPage />} />
        <Route path="/body-hair" element={<CollectionPage />} />
        <Route path="/gifts" element={<CollectionPage />} />
        <Route path="/concern" element={<CollectionPage />} />
        <Route path="/skin-type" element={<CollectionPage />} />
        <Route path="/wellness" element={<CollectionPage />} /> */}
        <Route path="/:category" element={<CollectionPage />} />
      </Routes>
   
  

   <Footer />
   
   </>
  )
}

export default App