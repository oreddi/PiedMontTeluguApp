import React from 'react';
import Hero from './Hero';
import MsgSection from './MsgSection';
import Events from './events/Events';
import Gallery from './Gallery';
import SponsorBanner from './SponsorBanner';

const Home = () => {
    return (
        <>

            <Hero />
            <SponsorBanner />
            <Events />
            <MsgSection />
            <Gallery />

            {/* Scroll to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed bottom-6 right-6 bg-pata-green text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition-all z-50 animate-bounce cursor-pointer flex items-center justify-center"
                aria-label="Scroll to top"
                title="Scroll to Top"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
            </button>
        </>
    );
};

export default Home;
