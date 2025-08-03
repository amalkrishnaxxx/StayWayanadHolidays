import React, { useEffect, useState } from 'react';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { app } from '../../firebaseConfig';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const db = getFirestore(app);

const PapularDestination = () => {
    const [destinations, setDestinations] = useState([]);
    const [currentImageIndex, setCurrentImageIndex] = useState({});
    const [loading, setLoading] = useState(true);
    const CLOUD_NAME = 'ddccdezhz';

    useEffect(() => {
        const fetchData = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, 'Destinations'));
                const data = [];

                querySnapshot.forEach((doc) => {
                    const docData = doc.data();
                    Object.keys(docData).forEach((key) => {
                        data.push(docData[key]);
                    });
                });

                const indices = {};
                data.forEach((_, i) => {
                    indices[i] = 0;
                });

                setDestinations(data);
                setCurrentImageIndex(indices);
            } catch (error) {
                console.error('Error fetching destinations:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleNext = (i, imageCount) => {
        setCurrentImageIndex((prev) => ({
            ...prev,
            [i]: (prev[i] + 1) % imageCount
        }));
    };

    const handlePrev = (i, imageCount) => {
        setCurrentImageIndex((prev) => ({
            ...prev,
            [i]: (prev[i] - 1 + imageCount) % imageCount
        }));
    };

    return (
        <div className='py-12 bg-gray-100'>
            <div className='container mx-auto px-4'>
                <h2 className='text-3xl font-bold text-center mb-8'>Popular Destinations</h2>

                <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                    {loading ? (
                        // Loading placeholders
                        Array(4).fill().map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse bg-white rounded-lg shadow-md p-4 space-y-4"
                            >
                                <div className="bg-gray-300 h-48 w-full rounded-md"></div>
                                <div className="h-5 bg-gray-300 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-full"></div>
                                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                            </div>
                        ))
                    ) : (
                        destinations.map((destination, index) => {
                            const imageIds = destination.imageIds || [];
                            const currentIndex = currentImageIndex[index] || 0;

                            return (
                                <div
                                    key={index}
                                    className='bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-transform duration-300 hover:scale-105'
                                >
                                    {/* Image Carousel */}
                                    {imageIds.length > 0 && (
                                        <div className='relative'>
                                            <img
                                                src={`https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${imageIds[currentIndex]}.jpg`}
                                                alt={`Image ${currentIndex + 1}`}
                                                className='w-full h-48 object-cover'
                                            />

                                            {imageIds.length > 1 && (
                                                <>
                                                    <button
                                                        onClick={() => handlePrev(index, imageIds.length)}
                                                        className='absolute top-1/2 left-2 transform -translate-y-1/2 bg-white bg-opacity-75 rounded-full p-1 shadow hover:bg-opacity-100'
                                                    >
                                                        <ChevronLeft className='w-5 h-5 text-gray-700' />
                                                    </button>
                                                    <button
                                                        onClick={() => handleNext(index, imageIds.length)}
                                                        className='absolute top-1/2 right-2 transform -translate-y-1/2 bg-white bg-opacity-75 rounded-full p-1 shadow hover:bg-opacity-100'
                                                    >
                                                        <ChevronRight className='w-5 h-5 text-gray-700' />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}

                                    {/* Destination Info */}
                                    <div className='p-4'>
                                        <h4 className='text-xl font-bold mb-1'>{destination.name}</h4>
                                        <p className='text-sm text-gray-600 mb-2'>{destination.description}</p>
                                        <p className='text-sm text-gray-700 mb-1'>
                                            <strong>Location:</strong> {destination.location}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default PapularDestination;
