import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import EventRegistrationModal from './EventRegistrationModal';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const EventSlider = ({ events }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);

    const handleRegisterClick = (event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    return (
        <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
            <Swiper
                modules={[Navigation, Pagination, Autoplay, EffectFade]}
                effect={'fade'}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                className="w-full h-full"
            >
                {events.map((event, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative w-full h-full">
                            {/* Background Image */}
                            <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = 'https://placehold.co/1200x600?text=Event+Image'; }}
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white">
                                <div className="max-w-3xl">
                                    <span className="inline-block px-4 py-1 bg-pata-red text-white text-xs md:text-sm font-bold uppercase tracking-widest rounded-full mb-4">
                                        Upcoming Event
                                    </span>
                                    <h2 className="text-3xl md:text-5xl font-oswald font-bold uppercase mb-4 leading-tight drop-shadow-lg">
                                        {event.title}
                                    </h2>
                                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-white/90 mb-6">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">📅</span>
                                            <span className="font-semibold">{event.date}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xl">📍</span>
                                            <span className="font-semibold">{event.location}</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-300 mb-8 line-clamp-2 md:line-clamp-none max-w-2xl">
                                        {event.description}
                                    </p>

                                    <button
                                        onClick={() => handleRegisterClick(event)}
                                        className="bg-pata-orange text-white py-3 px-8 rounded-lg font-bold uppercase tracking-wide hover:bg-orange-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 block md:inline-block text-center cursor-pointer"
                                    >
                                        Register Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Registration Modal */}
            <EventRegistrationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                eventTitle={selectedEvent?.title || ''}
                formUrl={selectedEvent?.registrationLink}
            />

            {/* Custom Navigation Styles */}
            <style>{`
                .swiper-button-next, .swiper-button-prev {
                    color: white;
                    opacity: 0;
                    transition: opacity 0.3s;
                }
                .group:hover .swiper-button-next, 
                .group:hover .swiper-button-prev {
                    opacity: 1;
                }
                .swiper-pagination-bullet {
                    background: white;
                    opacity: 0.5;
                }
                .swiper-pagination-bullet-active {
                    opacity: 1;
                    background: #e2ac53; /* PATA Gold */
                }
            `}</style>
        </div>
    );
};

export default EventSlider;
