import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'HOME', path: '/' },
        { name: 'ABOUT US', path: '/about' },
        { name: 'OUR TEAM', path: '/committee' }, // Added per search results
        { name: 'MEMBERSHIP', path: '/membership' },
        { name: 'EVENTS', path: '/events' },
        { name: 'GALLERY', path: '/gallery' },
        { name: 'SPONSORS', path: '/sponsors' },
        { name: 'CONTACT US', path: '/contact' },
    ];

    return (
        <header className="bg-white shadow-md sticky top-0 z-50 font-oswald">
            {/* Top Row: Branding & Actions */}
            <div className="container mx-auto px-4 py-3 flex justify-between items-center bg-white">

                {/* Left Side: Logo & Text */}
                <div className="flex items-center gap-4">
                    <Link to="/" className="flex-shrink-0">
                        <img
                            src="/images/Home/pata-logo-circle.png"
                            alt="PATA Logo"
                            className="w-16 h-16 md:w-20 md:h-20 object-contain hover:scale-105 transition-transform duration-300"
                        />
                    </Link>

                    <div className="flex flex-col justify-center">
                        <h1 className="font-bold leading-none">
                            <span className="text-lg md:text-2xl text-gray-800 uppercase tracking-wide block md:inline mr-2">PIEDMONT AREA</span>
                            <span className="text-lg md:text-2xl text-pata-red uppercase tracking-wide">TELUGU ASSOCIATION</span>
                        </h1>
                        <h2 className="text-sm md:text-lg font-semibold text-pata-green mt-1 font-open-sans">
                            పీడిమాంట్ ఏరియా తెలుగు అసోసియేషన్
                        </h2>
                    </div>
                </div>

                {/* Right Side Actions (Donate/Login - Visible on Desktop) */}
                <div className="hidden lg:flex items-center gap-4">
                    <Link
                        to="/donate"
                        className="bg-pata-gold text-gray-900 border-2 border-pata-gold px-6 py-2 rounded-full font-bold uppercase tracking-wider hover:bg-yellow-500 transition-all text-sm"
                    >
                        Donate
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-gray-800 focus:outline-none ml-auto"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <div className="w-6 h-0.5 bg-black mb-1.5"></div>
                    <div className="w-6 h-0.5 bg-black mb-1.5"></div>
                    <div className="w-6 h-0.5 bg-black"></div>
                </button>
            </div>

            {/* Bottom Row: Navigation Menu (Desktop) */}
            <div className="hidden lg:block bg-pata-red border-t-2 border-pata-gold shadow-sm">
                <div className="container mx-auto px-4">
                    <nav>
                        <ul className="flex justify-center gap-8 py-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-white font-bold text-sm tracking-widest hover:text-pata-gold transition-colors duration-300 uppercase py-2 border-b-2 border-transparent hover:border-pata-gold"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 py-4 px-4 shadow-lg absolute w-full left-0 top-full">
                    <ul className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link
                                    to={link.path}
                                    className="block text-gray-700 font-bold hover:text-pata-red uppercase border-b border-gray-100 pb-2"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link
                                to="/donate"
                                className="block w-full text-center bg-pata-gold text-gray-900 font-bold py-2 rounded-md hover:bg-yellow-500 uppercase mt-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Donate
                            </Link>
                        </li>
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Header;
