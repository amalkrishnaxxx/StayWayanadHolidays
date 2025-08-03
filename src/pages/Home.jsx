import React from 'react'
import PapularDestination from '../components/PapularDestination'
import Services from '../components/Services'
import Clients from '../components/Clients'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="overflow-hidden pt-16" >
      {/* Hero Section */}
      <div
        className="relative h-[90vh] sm:h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/Images/hero.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-black bg-opacity-40 z-20 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-float leading-tight">
            Explore the World With Us
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white mt-3 mb-6 max-w-md sm:max-w-xl">
            Discover amazing places in Kerala at exclusive deals
          </p>
          <Link
            to="/contact"
            className="bg-blue-900 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full text-sm sm:text-base md:text-lg transition-transform transform hover:scale-105"
          >
            Contact Now
          </Link>
        </div>
      </div>

      {/* Sections */}
      <PapularDestination />
      <Services />
      <Clients />
    </div>
  )
}

export default Home
