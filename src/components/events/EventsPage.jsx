import React, { useState, useEffect } from 'react';
import EventSlider from './EventSlider';
import sponsorsData from '../../data/sponsorsData.json';
import { upcomingEvents } from '../../data/eventsData.js';

const EventsPage = () => {
    // Upcoming Event Slider Data use shared data


    // Past Events Data (Extracted from piedmonttelugu.org)
    const pastEvents = [
        {
            "id": 1,
            "title": "Ugadi 2025",
            "date": "Saturday , 04/05/2025",
            "image": "/images/events/ugadi-2025.jpeg",
            "desc": "Celebrating Kroshi Nama Samvatsaram with cultural festivities."
        },
        {
            "id": 2,
            "title": "Kids Chess Tournament",
            "date": "Sunday , 03/09/2025",
            "image": "/images/events/kids-chess-tournament.jpeg",
            "desc": "Strategic battles and fun for young minds."
        },
        {
            "id": 3,
            "title": "PATA Event Calender for 2025",
            "date": "Wednesday , 01/01/2025",
            "image": "/images/events/pata-event-calender-for-2025.jpeg",
            "desc": "Complete schedule of community events for the year 2025."
        },
        {
            "id": 4,
            "title": "Bathukamma Sambaraalu 2024",
            "date": "Sunday , 10/06/2024",
            "image": "/images/events/bathukamma-sambaraalu-2024.jpeg",
            "desc": "The floral festival celebrated with traditional songs and dance."
        },
        {
            "id": 5,
            "title": "Fall Picnic 2024",
            "date": "Saturday , 09/14/2024",
            "image": "/images/events/fall-picnic-2024.jpeg",
            "desc": "Community picnic at High Point City Lake Park."
        },
        {
            "id": 8,
            "title": "Ladies Night 2023",
            "date": "Saturday , 12/09/2023",
            "image": "/images/events/ladies-night-2023.jpeg",
            "desc": "A special evening celebrating women in our community."
        },
        {
            "id": 9,
            "title": "Bathukamma-Dasara Sambaralu 2023",
            "date": "Saturday , 10/21/2023",
            "image": "/images/events/bathukamma-dasara-sambaralu-2023.jpeg",
            "desc": "Joint celebration of Bathukamma and Dasara."
        },
        {
            "id": 10,
            "title": "Ladies Night 2022",
            "date": "Friday , 12/02/2022",
            "image": "/images/events/ladies-night-2022.jpeg",
            "desc": "Annual Ladies Night celebration."
        }
    ];

    // Internal Component for rotating ads within a category
    const SponsorRotator = ({ category }) => {
        const [items, setItems] = useState(category.items);
        const [index, setIndex] = useState(0);

        // Filter out broken images
        const handleImageError = (idToRemove) => {
            setItems(prev => prev.filter(item => item.id !== idToRemove));
        };

        useEffect(() => {
            if (items.length <= 1) return;
            const interval = setInterval(() => {
                setIndex((prev) => (prev + 1) % items.length);
            }, 3000); // Change ad every 3 seconds
            return () => clearInterval(interval);
        }, [items.length]);

        // If no items match or all are broken, show nothing
        if (items.length === 0) return null;

        const sponsor = items[index % items.length];

        return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-gray-100 text-gray-800 text-center py-2 border-b border-gray-200">
                    <h3 className="text-sm font-oswald font-bold uppercase tracking-wide">{category.category}</h3>
                </div>
                <div className="flex items-center justify-center min-h-[160px] p-2 transition-all duration-500">
                    <img
                        key={sponsor.id} // Key change triggers animation
                        src={sponsor.image}
                        alt={sponsor.alt}
                        className="w-full h-auto object-contain block animate-fadeIn"
                        style={{ maxHeight: '160px' }}
                        onError={() => handleImageError(sponsor.id)}
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen font-open-sans">
            {/* Inject Animation Styles locally */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-in-out;
                }
            `}</style>

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content (75%) */}
                    <div className="w-full lg:w-3/4">

                        {/* UPCOMING EVENT SECTION (Slider) */}
                        <section className="mb-16">
                            <div className="flex items-center gap-4 mb-6">
                                <h2 className="text-2xl font-oswald text-gray-800 uppercase">Upcoming Events</h2>
                                <div className="flex-1 h-px bg-gray-300"></div>
                            </div>

                            <EventSlider events={upcomingEvents} />
                        </section>

                        {/* PAST EVENTS GRID */}
                        <section>
                            <div className="flex items-center gap-4 mb-8">
                                <h2 className="text-2xl font-oswald text-gray-800 uppercase">Past Events Archive</h2>
                                <div className="flex-1 h-px bg-gray-300"></div>
                            </div>

                            {/* Smaller Cards: 3 columns LG, 4 cols XL */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {pastEvents.map((event) => (
                                    <div key={event.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col h-full">
                                        {/* Reduced Image Height (h-32 for more compactness) */}
                                        <div className="h-32 overflow-hidden relative">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=PATA+Event'; }}
                                            />
                                            <div className="absolute top-0 right-0 bg-pata-orange text-white text-[10px] font-bold px-2 py-1 m-1 rounded shadow-md">
                                                {event.date.split(',')[0]}
                                            </div>
                                        </div>
                                        {/* Reduced Padding (p-3) */}
                                        <div className="p-3 flex-1 flex flex-col">
                                            <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1 line-clamp-1">{event.date}</div>
                                            <h3 className="text-sm font-oswald font-bold text-gray-900 group-hover:text-pata-red transition-colors mb-1 leading-tight">
                                                {event.title}
                                            </h3>
                                            <p className="text-gray-500 text-[10px] leading-relaxed mb-2 flex-1 line-clamp-2">
                                                {event.desc}
                                            </p>
                                            <button className="text-pata-red font-bold text-[10px] uppercase tracking-wide hover:underline self-start">
                                                View Gallery →
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12 text-center">
                                <button className="border-2 border-gray-300 text-gray-600 font-bold py-2 px-6 rounded-full hover:border-pata-red hover:text-pata-red transition-colors uppercase text-xs tracking-wider">
                                    Load More Events
                                </button>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar: Sponsors (25%) */}
                    <div className="w-full lg:w-1/4">
                        <div className="sticky top-28 space-y-6">
                            <div className="bg-pata-red text-white text-center py-3 rounded-t-xl mb-0 shadow-sm z-10 relative">
                                <h3 className="text-lg font-oswald font-bold uppercase tracking-wide">Our Sponsors</h3>
                            </div>

                            {/* Stationary Categories with Rotating Ads */}
                            <div className="space-y-6">
                                {sponsorsData.map((category, idx) => (
                                    <SponsorRotator key={idx} category={category} />
                                ))}
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EventsPage;
