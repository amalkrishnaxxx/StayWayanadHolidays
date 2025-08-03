import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FaEnvelope, FaMapMarkedAlt, FaPhone } from 'react-icons/fa';

const Contact = () => {
    const form = useRef();
    const [success, setSuccess] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            'service_3aceiim',
            'template_8awx6tr',
            form.current,
            'FZXS5pJWO9J-gCtzb'
        ).then(() => {
            setSuccess(true);
            form.current.reset();
        }).catch((error) => {
            console.error('EmailJS Error:', error);
            setSuccess(false);
        });
    };

    return (
        <div className="bg-gray-100">
            {/* Hero Image */}
            <div
                className="relative bg-cover bg-center h-96"
                style={{ backgroundImage: "url('/Images/hero.jpg')" }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center transition-opacity duration-500">
                    <h4 className="text-4xl md:text-6xl text-white font-bold animate-fadeInUp">
                        Contact Us
                    </h4>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12 grid gap-8 sm:grid-cols-1 md:grid-cols-2">
                {/* Contact Details */}
                <div className="bg-white rounded-lg shadow-md p-6 transition-transform duration-500 hover:scale-[1.02]">
                    <h3 className="text-xl font-bold mb-4">Contact Details</h3>
                    <div className="flex items-center mb-4">
                        <FaEnvelope className="text-blue-500 mr-2" />
                        <p>staywayanad1@gmail.com</p>
                    </div>
                    <div className="flex items-center mb-4">
                        <FaPhone className="text-blue-500 mr-2" />
                        <p>+91 98477 62193</p>
                    </div>
                    <div className="flex items-center mb-4">
                        <FaMapMarkedAlt className="text-blue-500 mr-2" />
                        <p>Wayanad, Kerala</p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white rounded-lg shadow-md p-6 transition-transform duration-500 hover:scale-[1.02]">
                    <h3 className="text-xl font-bold mb-4">Get in touch</h3>
                    <form ref={form} onSubmit={sendEmail} className="animate-fadeInUp">
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 transition"
                                placeholder="Your Name"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                required
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 transition"
                                placeholder="Phone Number"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Desired Destination</label>
                            <input
                                type="text"
                                name="destination"
                                required
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 transition"
                                placeholder="Your Destination"
                            />
                        </div>
                        <div className="mb-4 grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-gray-700 mb-2">Adults</label>
                                <input
                                    type="number"
                                    name="adults"
                                    min="0"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 transition"
                                    placeholder="0"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-2">Kids</label>
                                <input
                                    type="number"
                                    name="kids"
                                    min="0"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 transition"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Message</label>
                            <textarea
                                name="message"
                                rows="4"
                                required
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 transition"
                                placeholder="Your message here..."
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="py-2 px-5 bg-blue-500 text-white rounded hover:bg-blue-600 transition-all duration-300"
                        >
                            Send Message
                        </button>
                        {success && (
                            <p className="text-green-600 mt-4 transition-opacity duration-300 ease-in-out">
                                Message sent successfully!
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
