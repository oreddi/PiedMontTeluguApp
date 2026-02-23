import React, { useRef, useState } from 'react';
import sponsorsData from '../data/sponsorsData.json';
import { createPortal } from 'react-dom';

const SponsorsPage = () => {
    // Refs for scrolling to sections
    const sectionRefs = useRef({});
    // State for modal
    const [previewUrl, setPreviewUrl] = useState(null);
    const [previewTitle, setPreviewTitle] = useState('');

    const scrollToSection = (category) => {
        const element = sectionRefs.current[category];
        if (element) {
            // Offset for sticky headers (Main Header + Sponsors Header)
            const offset = 180;
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    const openPreview = (url, title) => {
        if (!url || url === '#') return;
        setPreviewUrl(url);
        setPreviewTitle(title);
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closePreview = () => {
        setPreviewUrl(null);
        setPreviewTitle('');
        document.body.style.overflow = 'auto';
    };

    // Modal Component
    const PreviewModal = () => {
        if (!previewUrl) return null;

        return createPortal(
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
                <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col relative">
                    {/* Modal Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
                        <div className="flex items-center gap-3">
                            <h3 className="font-oswald font-bold text-lg text-gray-800 uppercase tracking-wide truncate max-w-md">
                                {previewTitle}
                            </h3>
                            <a
                                href={previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs bg-pata-red text-white px-3 py-1 rounded-full hover:bg-red-700 transition-colors"
                            >
                                Open in New Tab
                            </a>
                        </div>
                        <button
                            onClick={closePreview}
                            className="text-gray-500 hover:text-red-600 transition-colors p-2 rounded-full hover:bg-gray-100"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Iframe Content */}
                    <div className="flex-1 bg-white relative">
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400 z-0">
                            Loading website...
                        </div>
                        <iframe
                            src={previewUrl}
                            title={previewTitle}
                            className="w-full h-full relative z-10"
                            border="0"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                        {/* Fallback for blocked iframes (X-Frame-Options) */}
                        <div className="absolute bottom-0 w-full bg-yellow-50 text-yellow-800 text-xs text-center py-2 border-t border-yellow-200 z-20 opacity-90">
                            If the website doesn't load here, standard security settings may block it. Please use the "Open in New Tab" button.
                        </div>
                    </div>
                </div>
            </div>,
            document.body
        );
    };

    // Helper component for Marquee Section
    const SponsorMarquee = ({ items, bgClass }) => {

        // Individual Card Component that handles its own visibility
        const SponsorCard = ({ sponsor }) => {
            const [visible, setVisible] = useState(true);

            if (!visible) return null;

            return (
                <div className="flex-shrink-0 mx-4 w-56 md:w-64">
                    <div className="group/card relative bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-pata-red/30 transition-all duration-300 aspect-[3/2] flex items-center justify-center p-6 overflow-hidden">
                        <img
                            src={sponsor.image}
                            alt={sponsor.alt}
                            className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover/card:scale-105"
                            onError={() => setVisible(false)} // Hide entire card on error
                        />
                        {/* Modern Hover Overlay */}
                        {sponsor.link && sponsor.link !== '#' && (
                            <div className="absolute inset-0 bg-white/90 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px] cursor-pointer"
                                onClick={() => openPreview(sponsor.link, sponsor.alt || 'Sponsor Website')}
                            >
                                <button
                                    className="bg-pata-red text-white text-[10px] font-bold uppercase tracking-widest px-5 py-2 rounded-full transform translate-y-2 group-hover/card:translate-y-0 duration-300 shadow-lg hover:bg-red-700"
                                >
                                    Quick Preview
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            );
        };

        // If only 1 item
        if (items.length === 1) {
            return (
                <div className={`flex justify-center py-4 ${bgClass} rounded-2xl`}>
                    <SponsorCard sponsor={items[0]} />
                </div>
            );
        }

        // Marquee for multiple items
        // We need to be careful with marquee duplication. If items are hidden, the marquee might have gaps or be too short.
        // Ideally we filter first, but we can't filter async image loads easily in parent without verifying all images first.
        // A simple approach for the marquee with client-side hiding is to let them hide, and the marquee will just have "invisible" spots 
        // effectively shrinking. However, the `gap` or `mx-4` is on the container.
        // My SponsorCard has the `mx-4` wrapper. So if it returns null, the gap is gone too. This is perfect.

        const marqueeItems = items.length < 5 ? [...items, ...items, ...items, ...items, ...items, ...items] : [...items, ...items, ...items];

        // Calculate dynamic duration based on total items to ensure constant speed
        // Base speed: 6 seconds per item
        const animationDuration = `${marqueeItems.length * 6}s`;

        return (
            <div className={`relative overflow-hidden group py-4 ${bgClass} rounded-2xl`}>
                <div
                    className="flex w-max hover:[animation-play-state:paused]"
                    style={{
                        animation: `marquee-limitless ${animationDuration} linear infinite`
                    }}
                >
                    {marqueeItems.map((sponsor, index) => (
                        <SponsorCard key={`${sponsor.id}-${index}`} sponsor={sponsor} />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="bg-gray-50 min-h-screen font-open-sans pb-16">
            <PreviewModal />

            {/* Custom Animation Style */}
            <style>{`
                @keyframes marquee-limitless {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                /* Removed fixed animate-marquee-slow class in favor of dynamic inline style */
                
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.95); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.2s ease-out forwards;
                }
            `}</style>

            {/* Header Section (Adjusted Z-Index to 40) */}
            <div className="bg-white/90 backdrop-blur-md pt-4 pb-4 mb-8 shadow-sm relative sticky top-[80px] lg:top-[100px] z-40 border-b border-gray-100 transition-all duration-300">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-xl font-bold text-gray-900 uppercase tracking-[0.2em] mb-4">
                        Our Valued Sponsors
                    </h1>

                    {/* Category Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {sponsorsData.map((group, idx) => (
                            <button
                                key={idx}
                                onClick={() => scrollToSection(group.category)}
                                className="px-4 py-1.5 bg-white hover:bg-gray-900 hover:text-white text-gray-600 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest border border-gray-200 transition-all duration-300 shadow-sm hover:shadow-md"
                            >
                                {group.category}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-2 md:px-4">
                <div className="space-y-10">
                    {sponsorsData.map((categoryGroup, index) => {
                        // Alternate background colors for sections
                        const bgClass = index % 2 === 0 ? 'bg-blue-50/50' : 'bg-orange-50/50';

                        return (
                            <div
                                key={index}
                                className="relative scroll-mt-40"
                                ref={(el) => (sectionRefs.current[categoryGroup.category] = el)}
                            >
                                {/* Section Header (Modern Typography) */}
                                <div className="flex items-center gap-4 mb-4 px-2">
                                    {/* Custom styled category title */}
                                    <h2 className="text-2xl font-bold text-gray-800 font-open-sans tracking-tight">
                                        <span className="text-pata-red border-b-2 border-pata-red pb-1">{categoryGroup.category.split(' ')[0]}</span>
                                        <span className="font-light text-gray-400 ml-2">{categoryGroup.category.split(' ').slice(1).join(' ')}</span>
                                    </h2>
                                    <div className="flex-1 h-px bg-gray-100 border-t border-dashed border-gray-300"></div>
                                </div>

                                {/* Marquee Section with Background */}
                                <SponsorMarquee
                                    items={categoryGroup.items}
                                    bgClass={bgClass}
                                />
                            </div>
                        );
                    })}
                </div>

                {/* CTA Section (Minimal) */}
                <div className="mt-16 text-center opacity-80 hover:opacity-100 transition-opacity">
                    <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Want to join this list?</p>
                    <a
                        href="https://piedmonttelugu.org/p/become-a-sponsor.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pata-red font-bold uppercase tracking-widest border-b border-pata-red hover:text-red-700 transition-colors text-xs"
                    >
                        Become a Partner
                    </a>
                </div>
            </div>
        </div>
    );
};

export default SponsorsPage;
