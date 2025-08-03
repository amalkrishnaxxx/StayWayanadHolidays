import React from 'react';
import { motion } from 'framer-motion';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2
        }
    }
};

const About = () => {
    return (
        <div className="text-gray-800">

            {/* Hero Banner */}
            <div className='relative bg-cover bg-center h-96' style={{ backgroundImage: "url('/Images/hero.jpg')" }}>
                <div className='absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center px-4'>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className='text-white text-4xl md:text-6xl font-extrabold mb-2'
                    >
                        About Us
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className='text-white text-lg md:text-xl max-w-2xl'
                    >
                        Discover the art of travel with personalized experiences and heartfelt hospitality.
                    </motion.p>
                </div>
            </div>

            {/* Main Content */}
            <motion.div
                className='container mx-auto px-6 py-16'
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={staggerContainer}
            >
                <div className='grid grid-cols-1 md:grid-cols-2 gap-10'>

                    {/* Left Image */}
                    <motion.div variants={fadeInUp}>
                        <img
                            src="/Images/hero.jpg"
                            alt="Stay Wayanad Holidays"
                            className='rounded-xl shadow-lg w-full h-auto object-cover'
                        />
                    </motion.div>

                    {/* Right Content */}
                    <motion.div className='flex flex-col justify-center space-y-6' variants={staggerContainer}>
                        <motion.h2 variants={fadeInUp} className='text-3xl font-bold text-blue-900'>
                            Welcome to Stay Wayanad Holidays
                        </motion.h2>
                        <motion.p variants={fadeInUp}>
                            At <strong>Stay Wayanad Holidays</strong>, we do more than book trips — we create experiences that inspire.
                        </motion.p>

                        <motion.div variants={fadeInUp}>
                            <h3 className='text-2xl font-semibold text-blue-800 mb-2'>Who We Are</h3>
                            <p>
                                Founded by passionate travel enthusiasts, Stay Wayanad Holidays is a locally-rooted agency...
                            </p>
                        </motion.div>

                        <motion.div variants={fadeInUp}>
                            <h3 className='text-2xl font-semibold text-blue-800 mb-2'>Why Travel With Us?</h3>
                            <ul className='list-disc list-inside space-y-2'>
                                <li><strong>Tailored Itineraries:</strong> Every journey is personalized...</li>
                                <li><strong>Trusted Partnerships:</strong> We collaborate with top hospitality providers...</li>
                                <li><strong>End-to-End Support:</strong> From planning to return, we’re just a call away.</li>
                                <li><strong>Transparent Pricing:</strong> Honest quotes with no hidden costs.</li>
                            </ul>
                        </motion.div>

                        <motion.div variants={fadeInUp}>
                            <h3 className='text-2xl font-semibold text-blue-800 mb-2'>Our Mission</h3>
                            <p>
                                We aim to make travel more meaningful by connecting you to the soul of every destination...
                            </p>
                        </motion.div>

                        <motion.div variants={fadeInUp}>
                            <h3 className='text-2xl font-semibold text-blue-800 mb-2'>Our Values</h3>
                            <ul className='list-disc list-inside space-y-2'>
                                <li><strong>Integrity:</strong> We operate with honesty and fairness.</li>
                                <li><strong>Passion:</strong> Every trip is planned with love and enthusiasm.</li>
                                <li><strong>Responsibility:</strong> We promote responsible tourism...</li>
                            </ul>
                        </motion.div>

                        <motion.p variants={fadeInUp} className='text-lg font-semibold italic text-blue-900'>
                            Ready to explore the unknown, the serene, and the unforgettable? <br/> Let’s journey together.
                    </motion.p>
            </motion.div>

        </div>
            </motion.div >
        </div >
    );
};

export default About;
