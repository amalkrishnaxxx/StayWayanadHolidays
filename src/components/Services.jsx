import React from 'react';
import {
    FaMapMarkedAlt,
    FaRegCalendarCheck,
    FaUserFriends,
    FaRoute,
    FaBed
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <FaMapMarkedAlt className="text-4xl text-blue-500" />,
        title: 'Personalized Travel Planning',
        description:
            'Since 2009, we’ve specialized in custom travel itineraries for Kerala, Tamil Nadu, Karnataka, Delhi, Agra, Manali, Coorg, and more.',
    },
    {
        icon: <FaBed className="text-4xl text-blue-500" />,
        title: 'Stay & Accommodation',
        description:
            'We help you find hand-picked stays — from homestays in Wayanad to resorts in Manali — tailored to your comfort and budget.',
    },
    {
        icon: <FaRegCalendarCheck className="text-4xl text-blue-500" />,
        title: 'Customized Itineraries',
        description:
            'From sightseeing to unique local experiences, we tailor every part of your trip to match your preferences and travel goals.',
    },
    {
        icon: <FaRoute className="text-4xl text-blue-500" />,
        title: 'Multi-Destination Tours',
        description:
            'Plan seamless tours across Delhi, Agra, Manali, Coorg, and South Indian destinations with expert route planning.',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

const Services = () => {
    return (
        <div className="py-12 bg-gray-100">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-center mb-2"
                >
                    Our Services
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-center text-gray-600 mb-8 max-w-3xl mx-auto"
                >
                    We provide the best personalized travel agent services across Kerala, Tamil Nadu, Karnataka, Delhi, Agra, Manali, Coorg, and more — including stays, custom tours, and expert itinerary planning. Let’s create your perfect travel experience.
                </motion.p>

                <motion.div
                    className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            className="bg-white rounded-lg shadow-md flex flex-col p-4 items-center text-center cursor-pointer transform transition duration-300 hover:scale-105"
                        >
                            <div className="mb-4">{service.icon}</div>
                            <div className="p-4">
                                <h4 className="text-xl font-bold mb-2">{service.title}</h4>
                                <p className="text-gray-600">{service.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default Services;
