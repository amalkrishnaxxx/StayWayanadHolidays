import React from 'react'
import PapularDestination from '../components/PapularDestination'
import Services from '../components/Services'
import Clients from '../components/Clients'
import { Link } from 'react-router-dom'
import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
}

const sectionFadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } }
}

const Home = () => {
  return (
    <div className="overflow-hidden pt-16">

      {/* Hero Section */}
      <div
        className="relative h-[90vh] sm:h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/Images/hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black/50 to-transparent z-10" />
        <div className="absolute inset-0 bg-black bg-opacity-40 z-20 flex flex-col items-center justify-center text-center px-4">

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-4"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
            >
              Explore the World With Us
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-base sm:text-lg md:text-xl text-white mt-3 mb-6 max-w-md sm:max-w-xl mx-auto"
            >
              Discover amazing places in Kerala at exclusive deals
            </motion.p>

            <motion.a
              variants={fadeInUp}
              href="https://wa.me/919847762193?text=Hi%2C%20I'm%20interested%20in%20your%20travel%20services.%20Could%20you%20please%20provide%20more%20details%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-800 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full text-sm sm:text-base md:text-lg transition-transform transform hover:scale-105 inline-flex items-center gap-2"
            >
              <FaWhatsapp className="text-lg md:text-xl" />
              WhatsApp Now
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Sections with animations on scroll */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionFadeIn}
      >
        <PapularDestination />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionFadeIn}
      >
        <Services />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionFadeIn}
      >
        <Clients />
      </motion.div>
    </div>
  )
}

export default Home
