import React, { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Logo from '../../public/Images/SWH-MainLogo.svg'

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About' }
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-all">
            <div className="container mx-auto px-4 flex justify-between items-center h-16">
                <img src={Logo} alt="Company_Logo" className='max-w-20 max-h-20' />

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="relative group px-2 py-1 text-gray-800 hover:text-blue-600 transition-colors duration-300"
                        >
                            <span className="relative z-10">{link.label}</span>
                            <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                        </Link>
                    ))}
                    {/* Contact Button */}
                    <Link
                        to="/contact"
                        className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-full font-semibold shadow-md hover:bg-blue-700 transition duration-300"
                    >
                        Contact
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-gray-800">
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden bg-white ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="flex flex-col items-center space-y-6 py-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-semibold text-gray-700 hover:text-blue-600 transition duration-300"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {/* Contact Button in Mobile */}
                    <Link
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold shadow-md hover:bg-blue-700 transition duration-300"
                    >
                        Contact
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
