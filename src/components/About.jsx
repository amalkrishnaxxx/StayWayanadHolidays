import React from 'react';

const About = () => {
    return (
        <div>

            {/* Hero Banner */}
            <div className='relative bg-cover bg-center h-96' style={{ backgroundImage: "url('/Images/hero.jpg')" }}>
                <div className='absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center'>
                    <h4 className='text-4xl md:text-6xl text-white font-bold'>About Us</h4>
                </div>
            </div>

            {/* Main Content */}
            <div className='container mx-auto px-4 py-12'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>

                    {/* Left Image */}
                    <div>
                        <img src="/Images/hero.jpg" alt="Stay Wayanad Holidays" className='rounded-lg shadow-md w-full h-auto' />
                    </div>

                    {/* Right Content */}
                    <div className='flex flex-col justify-center'>
                        <h3 className='text-2xl font-bold mb-2'>Welcome to Stay Wayanad Holidays</h3>
                        <p className='text-gray-700 mb-4'>
                            At <strong>Stay Wayanad Holidays</strong>, your journey begins with passion, precision, and personalized care. As your dedicated travel partner, we specialize in crafting unforgettable experiences across Kerala, Tamil Nadu, Karnataka, Delhi, Agra, Manali, Coorg, and beyond.
                        </p>

                        <h3 className='text-2xl font-bold mb-2'>Why Travel With Us?</h3>
                        <ul className='list-disc list-inside text-gray-700 mb-4'>
                            <li><strong>Tailored Itineraries:</strong> We curate every detail of your trip based on your style and interests.</li>
                            <li><strong>Expert Insights:</strong> Local knowledge meets global standards for a truly immersive experience.</li>
                            <li><strong>Seamless Service:</strong> From stays to transportation, we handle it all so you can focus on the journey.</li>
                        </ul>

                        <h3 className='text-2xl font-bold mb-2'>Our Mission</h3>
                        <p className='text-gray-700 mb-4'>
                            To make travel more than just movement — we make it meaningful. We strive to connect travelers to the soul of every destination, especially the untouched beauty of Wayanad and beyond.
                        </p>

                        <p className='text-gray-800 font-semibold italic'>
                            Let's explore together! ✈️🌏
                        </p>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default About;
