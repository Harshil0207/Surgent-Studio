import { react, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Project from './Components/Project'
import Careers from './Components/Careers'
import FullLogo from './Components/FullLogo'
import Footer from './Components/Footer'
import Details from './Components/About';
import Contact from './Pages/Contact';
import AboutPages from './Pages/About/AboutPages'
import CareersPages from './Pages/CareersPages'
import ProjectPages from './Pages/Projects/ProjectPages'
import NewsPages from './Pages/NewsPages'
import Story from './Pages/About/Story'


// Separator Component
const Separator = () => (
  <div className="relative w-full h-32 bg-black overflow-hidden">
    {/* Gradient Line */}
    <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
    {/* Center Decorative Element */}
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center space-x-4">
      <div className="w-2 h-2 bg-white/40 rounded-full" />
      <div className="w-3 h-3 bg-white/60 rounded-full" />
      <div className="w-2 h-2 bg-white/40 rounded-full" />
    </div>
    {/* Side Accents */}
    <div className="absolute top-1/2 left-8 transform -translate-y-1/2 w-1 h-1 bg-white/30 rounded-full" />
    <div className="absolute top-1/2 right-8 transform -translate-y-1/2 w-1 h-1 bg-white/30 rounded-full" />
  </div>
);

function App() {
  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup)
  }

  const handleAuthModal = () => {
    setShowAuthModal((prev) => !prev)
  }
  return (
    <Router>
      <Navbar handleOrderPopup={handleOrderPopup} handleAuthModal={handleAuthModal} />
      <Routes>
        <Route path='/' element={
          <>
            <Hero />
            <Separator />
            <Project />
            <Separator />
            <Details />
            <Separator />
            <Careers />
            <Separator />
            <FullLogo />
            <Separator />
          </>
        } />
        <Route path='/about' element={<AboutPages />} />
        <Route path='/projects' element={<ProjectPages />} />
        <Route path='/news' element={<NewsPages />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/careers' element={<CareersPages />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App





// remainig parts are news , careers , contact 