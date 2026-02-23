import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import sponsorsData from '../../data/sponsorsData.json';

const Membership = () => {
    const navigate = useNavigate();
    // Membership Plans Data
    const membershipPlans = [
        {
            title: "Annual Membership",
            price: "$100",
            duration: "per year",
            benefits: [
                "Free entry: Sankranthi, Ugadi, Picnic & Dasara",
                "Discounted entry: Ladies & Mens Night events",
                "Discounted entry: Sports (Cricket, Volley, Pickleball, Chess)"
            ],
            color: "border-blue-200",
            btnColor: "bg-blue-400 hover:bg-green-700"
        },
        {
            title: "3 Years Membership",
            price: "$250",
            duration: "for 3 years",
            benefits: [
                "Free entry: Sankranthi, Ugadi, Picnic & Dasara",
                "Discounted entry: Ladies & Mens Night events",
                "Discounted entry: Sports (Cricket, Volley, Pickleball, Chess)"
            ],
            color: "border-blue-200",
            btnColor: "bg-blue-400 hover:bg-green-700"
        },
        {
            title: "5 Years Membership",
            price: "$425",
            duration: "for 5 years",
            benefits: [
                "Free entry: Sankranthi, Ugadi, Picnic & Dasara",
                "Discounted entry: Ladies & Mens Night events",
                "Discounted entry: Sports (Cricket, Volley, Pickleball, Chess)"
            ],
            color: "border-blue-200",
            btnColor: "bg-blue-400 hover:bg-green-700"
        }
    ];

    // Sponsors Data (Flattened for Carousel)
    const allSponsors = sponsorsData.flatMap(category => category.items);

    const [validSponsors, setValidSponsors] = useState(allSponsors);
    const [currentSponsorIndex, setCurrentSponsorIndex] = useState(0);

    // Filter out broken images
    const handleImageError = (failedId) => {
        setValidSponsors(prev => prev.filter(s => s.id !== failedId));
        // Do NOT reset index here, just let it continue to next valid item
    };

    // Auto-scroll logic for sponsors
    useEffect(() => {
        if (validSponsors.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentSponsorIndex((prevIndex) => (prevIndex + 1));
        }, 3000); // Change every 3 seconds

        return () => clearInterval(interval);
    }, [validSponsors.length]);

    const currentSponsor = validSponsors.length > 0 ? validSponsors[currentSponsorIndex % validSponsors.length] : null;

    return (
        <div className="bg-gray-50 min-h-screen font-open-sans">
            {/* Header Spacer - Reduced from pt-28 */}
            <div className="pt-20"></div>

            <div className="container mx-auto px-4 pb-16">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content: Membership Plans (75%) */}
                    <div className="w-full lg:w-3/4 bg-white rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">

                        {/* Header Section with Dynamic Background */}
                        <div className="bg-gradient-to-r from-pata-orange/10 to-pata-red/10 p-6 md:p-8">
                            <h2 className="text-3xl font-oswald font-bold text-gray-800 mb-2 uppercase text-center md:text-left">
                                <span className="text-pata-red">Membership</span> Plans
                            </h2>
                            <p className="text-gray-600 text-center md:text-left max-w-2xl">
                                Join the Piedmont Area Telugu Association today! Choose a plan that suits you best and enjoy exclusive benefits while supporting our community.
                            </p>
                        </div>

                        <div className="p-5 md:p-6 relative z-10">

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
                                {membershipPlans.map((plan, index) => (
                                    <div
                                        key={index}
                                        className={`bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-t-8 ${plan.color} transform hover:-translate-y-2 flex flex-col`}
                                    >
                                        <div className="p-6 flex-grow flex flex-col">
                                            <h3 className="text-xl font-bold text-gray-800 uppercase mb-4 text-center">{plan.title}</h3>
                                            <div className="flex flex-col items-center mb-6">
                                                <div className={`text-3xl font-semibold-200 text-indigo-500 ${plan.color.replace('border-', 'text-')}`}>{plan.price}</div>
                                                <span className="text-gray-500 text-sm font-medium mt-1">{plan.duration}</span>
                                            </div>

                                            <div className="border-t border-gray-100 my-4 w-full"></div>

                                            <ul className="space-y-3 mb-8 flex-grow">
                                                {plan.benefits.map((benefit, i) => (
                                                    <li key={i} className="flex items-start text-gray-600 text-sm">
                                                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                                        </svg>
                                                        {benefit}
                                                    </li>
                                                ))}
                                            </ul>

                                            <button
                                                onClick={() => navigate('/register', { state: { plan } })}
                                                className={`w-full py-3 rounded-lg font-bold text-white uppercase tracking-wider transition-colors shadow-md ${plan.btnColor}`}
                                            >
                                                Sign Up
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Sponsors Carousel (25%) */}
                    <div className="w-full lg:w-1/4">
                        <div className="sticky top-28 space-y-6">

                            {validSponsors.length > 0 && (
                                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                                    <div className="bg-pata-red text-white text-center py-3">
                                        <h3 className="text-lg font-oswald font-bold uppercase tracking-wide">Our Sponsors</h3>
                                    </div>
                                    <div className="p-6 flex items-center justify-center min-h-[250px] bg-gray-50">
                                        <div className="animate-fadeIn w-full flex justify-center">
                                            {currentSponsor && (
                                                <img
                                                    key={currentSponsor.id} // Key forces re-render for animation
                                                    src={currentSponsor.image}
                                                    alt={currentSponsor.alt}
                                                    className="max-h-48 w-auto object-contain transition-opacity duration-500"
                                                    onError={() => handleImageError(currentSponsor.id)}
                                                />
                                            )}
                                        </div>
                                    </div>
                                    <div className="bg-gray-100 py-2 flex justify-center gap-2">
                                        {validSponsors.map((_, idx) => (
                                            <div
                                                key={idx}
                                                className={`w-2 h-2 rounded-full transition-colors duration-300 ${idx === currentSponsorIndex ? 'bg-pata-red' : 'bg-gray-300'}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Additional Ad Space / Info */}
                            <div className="bg-pata-gold/10 border border-pata-gold rounded-xl p-6 text-center">
                                <h4 className="font-bold text-pata-red mb-2 uppercase">Advertise With Us</h4>
                                <p className="text-sm text-gray-700 mb-4">Promote your business to the extensive PATA community.</p>
                                <a href="/contact" className="inline-block bg-pata-red text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-red-800 transition-colors uppercase">
                                    Contact Us
                                </a>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Membership;
