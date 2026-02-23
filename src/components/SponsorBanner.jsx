import React from 'react';
import sponsorsData from '../data/sponsorsData.json';

const SponsorBanner = () => {
    // Flatten all sponsors into a single list for the banner
    const allSponsors = sponsorsData.flatMap(category => category.items);

    // Sub-component to handle individual sponsor error state
    const SponsorItem = ({ sponsor }) => {
        const [visible, setVisible] = React.useState(true);

        if (!visible) return null;

        return (
            <div className="flex-shrink-0 mx-8 flex items-center justify-center h-20 w-40 md:h-24 md:w-48 bg-white">
                <img
                    src={sponsor.image}
                    alt={sponsor.alt || 'Sponsor'}
                    className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300"
                    onError={() => setVisible(false)}
                />
            </div>
        );
    };

    return (
        <div className="w-full bg-white py-6 overflow-hidden shadow-sm border-b border-gray-100">
            <div className="container mx-auto px-4 mb-6 text-center">
                <h3 className="font-oswald font-bold text-gray-400 text-sm tracking-[0.2em] uppercase">Our Sponsors</h3>
            </div>
            <div className="flex animate-marquee-horizontal w-max hover:pause">
                {/* Original Set */}
                {allSponsors.map((sponsor, index) => (
                    <SponsorItem key={`sponsor-${index}`} sponsor={sponsor} />
                ))}
                {/* Duplicate Set for Infinite Scroll */}
                {allSponsors.map((sponsor, index) => (
                    <SponsorItem key={`sponsor-dup-${index}`} sponsor={sponsor} />
                ))}
            </div>

            <style>{`
                @keyframes marquee-horizontal {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee-horizontal {
                    animation: marquee-horizontal 120s linear infinite;
                }
                .hover\\:pause:hover {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
};

export default SponsorBanner;
