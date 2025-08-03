import React from 'react';
import { FaMapMarkedAlt, FaRegCalendarCheck, FaUserFriends, FaRoute, FaBed } from 'react-icons/fa';

const services = [
    {
        icon: <FaMapMarkedAlt className="text-4xl text-blue-500" />,
        title: 'Personalized Travel Planning',
        description: 'Since 2009, we’ve specialized in custom travel itineraries for Kerala, Tamil Nadu, Karnataka, Delhi, Agra, Manali, Coorg, and more.',
    },
    {
        icon: <FaBed className="text-4xl text-blue-500" />,
        title: 'Stay & Accommodation',
        description: 'We help you find hand-picked stays — from homestays in Wayanad to resorts in Manali — tailored to your comfort and budget.',
    },
    {
        icon: <FaRegCalendarCheck className="text-4xl text-blue-500" />,
        title: 'Customized Itineraries',
        description: 'From sightseeing to unique local experiences, we tailor every part of your trip to match your preferences and travel goals.',
    },
    {
        icon: <FaRoute className="text-4xl text-blue-500" />,
        title: 'Multi-Destination Tours',
        description: 'Plan seamless tours across Delhi, Agra, Manali, Coorg, and South Indian destinations with expert route planning.',
    },
];

const Services = () => {
    return (
        <div className="py-12 bg-gray-100">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-2">Our Services</h2>
                <p className="text-center text-gray-600 mb-8 max-w-3xl mx-auto">
                    We provide the best personalized travel agent services across Kerala, Tamil Nadu, Karnataka, Delhi, Agra, Manali, Coorg, and more — including stays, custom tours, and expert itinerary planning. Let’s create your perfect travel experience.
                </p>
                <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md flex flex-col p-4 items-center text-center cursor-pointer transform transition duration-300 hover:scale-105"
                        >
                            <div className="mb-4">{service.icon}</div>
                            <div className="p-4">
                                <h4 className="text-xl font-bold mb-2">{service.title}</h4>
                                <p className="text-gray-600">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
