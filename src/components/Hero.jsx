import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative h-[500px] flex items-center justify-center text-center overflow-hidden bg-gray-900">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                {/* Traditional Cultural Theme - Maroon/Gold/Saffron */}
                <div className="absolute inset-0 bg-gradient-to-r from-red-900 via-rose-800 to-amber-900 opacity-100"></div>

                {/* Decorative Pattern Overlay */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #ffd700 0%, transparent 20%), radial-gradient(circle at 80% 30%, #ff8c00 0%, transparent 20%)' }}></div>
            </div>

            {/* Kuchipudi Art Background - Transparent Outline Images (Z-10 to sit above bg) */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                {/* Left Dancer - Moved inwards to be closer to text */}
                <img
                    src="/images/Home/teluguThalli.png"
                    alt="Telugu Thalli"
                    className="absolute bottom-0 left-0 h-4/5 md:h-full w-auto object-contain opacity-60 mix-blend-screen transform translate-x-7 md:translate-x-30"
                />
                {/* Right Dancer */}
                <img
                    src="/images/Home/kuchiPudi-right-image23.png"
                    alt="Kuchipudi Dancer Right"
                    className="absolute bottom-0 right-0 h-4/5 md:h-full w-auto object-contain opacity-20 md:opacity-60 mix-blend-screen transform translate-x-10 md:translate-x-0"
                />
            </div>

            <div className="container mx-auto px-4 relative z-30 mt-6">
                <div className="max-w-4xl mx-auto">
                    {/* Year & Location */}
                    <h3 className="text-pata-gold font-bold tracking-[0.2em] text-[10px] md:text-sm mb-3 uppercase font-oswald animate-fade-in-up">
                        EST. 2013 • GREENSBORO, NC
                    </h3>

                    <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold text-white mb-4 font-oswald tracking-wide leading-tight drop-shadow-lg">
                        <span className="text-white">PIEDMONT AREA</span> <br />
                        <span className="text-pata-gold">TELUGU ASSOCIATION</span>
                    </h1>

                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-pata-gold to-transparent mx-auto mb-8"></div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-2">
                        <Link
                            to="/membership"
                            className="bg-pata-red text-white border-2 border-pata-red px-6 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-red-800 hover:border-red-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 text-xs md:text-sm w-48 text-center sm:w-auto"
                        >
                            Become a Member
                        </Link>
                        <Link
                            to="/donate"
                            className="bg-transparent text-white border-2 border-white px-6 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-pata-red transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 text-xs md:text-sm w-48 text-center sm:w-auto"
                        >
                            Donate Now
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
                <svg className="w-6 h-6 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
