import React from 'react';

const About = () => {
    const committee = [
        { name: "Ravi Gutti", role: "President", img: "7-ravigutti.jpeg" },
        { name: "Thirupathi Dongala", role: "Vice President", img: "35-thirupathidongala.jpeg" },
        { name: "Ananth Bhattu", role: "Treasurer", img: "6-ananthbhattu.jpeg" },
        { name: "Venkat Pereddy", role: "General Secretary", img: "49-venkatpereddy.jpeg" },

    ];

    return (
        <div className="bg-white min-h-screen">
            {/* Introduction - Updated Content */}
            <section className="py-20 lg:py-28">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-12 items-stretch">
                        <div className="md:w-2/3 flex flex-col justify-center">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-1 bg-pata-orange"></div>
                                <h4 className="text-pata-orange font-bold uppercase tracking-widest text-sm">Since 2011</h4>
                            </div>
                            <h2 className="text-3xl md:text-5xl font-oswald font-bold text-gray-900 mb-8 leading-tight">
                                Serving the Telugu Community in the Piedmont Triad
                            </h2>
                            <p className="text-gray-600 leading-relaxed mb-6 font-light text-lg">
                                The Piedmont Area Telugu Association (PATA) is a non-profit organization established in 2011 to serve the Telugu-speaking community in the Triad Area of North Carolina. We cover a wide region including <strong className="font-semibold text-gray-800">High Point, Winston-Salem, Greensboro, Jamestown, Colfax, Kernersville, Oak Ridge, Burlington, and Summerfield</strong>.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                PATA is recognized as the largest Telugu organization in the Triad, with a membership exceeding 1000 individuals. Our core mission is to facilitate coordination, communication, and support among Telugu people, creating a home away from home for families in the region.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                We place a strong emphasis on fostering cultural, educational, social, and charitable interactions. Our diverse membership includes professionals from various fields such as healthcare, research, engineering, and technology, all united by our shared heritage.
                            </p>
                        </div>

                        {/* Right Side: Vertical Image Slider - Narrower & Stretched */}
                        <div className="md:w-1/3 relative min-h-[500px] md:min-h-0 mt-8 md:mt-0 rounded-2xl bg-gray-50 border border-gray-100 shadow-xl overflow-hidden">
                            {/* Absolute Wrapper to fill the flex-stretched parent */}
                            <div className="absolute inset-0 w-full h-full overflow-hidden">
                                <div className="absolute top-0 left-0 w-full z-10 h-16 bg-gradient-to-b from-white to-transparent"></div>
                                <div className="absolute bottom-0 left-0 w-full z-10 h-16 bg-gradient-to-t from-white to-transparent"></div>

                                <div className="animate-marquee-vertical space-y-4 p-4">
                                    {/* Duplicate list for seamless scrolling (4 images x 2) */}
                                    {[
                                        "TeluguCommitte.jpg", "TeluguDance.jpg", "TeluguKids.jpg", "TeluguActing.jpg",
                                        "TeluguCommitte.jpg", "TeluguDance.jpg", "TeluguKids.jpg", "TeluguActing.jpg"
                                    ].map((img, index) => (
                                        <div key={index} className="w-full rounded-xl overflow-hidden shadow-md border-2 border-white">
                                            <img
                                                src={`/images/telugucommitte/${img}`}
                                                alt="PATA Community"
                                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <style>{`
                                @keyframes marquee-vertical {
                                    0% { transform: translateY(0); }
                                    100% { transform: translateY(-50%); }
                                }
                                .animate-marquee-vertical {
                                    animation: marquee-vertical 20s linear infinite;
                                }
                                .animate-marquee-vertical:hover {
                                    animation-play-state: paused;
                                }
                            `}</style>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Cards */}
            <section className="py-20 bg-gray-50 border-y border-gray-100">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-10 rounded-xl shadow-lg border-t-4 border-pata-orange hover:-translate-y-1 transition-transform">
                            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-6 text-pata-orange">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                            <h3 className="text-2xl font-oswald font-bold text-gray-900 mb-4">OUR MISSION</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To preserve, protect, and promote the cultural heritage of Telugu speaking people in the Piedmont area. To provide a forum for social, cultural, educational, and charitable interaction among its members.
                            </p>
                        </div>
                        <div className="bg-white p-10 rounded-xl shadow-lg border-t-4 border-pata-green hover:-translate-y-1 transition-transform">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-pata-green">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                            </div>
                            <h3 className="text-2xl font-oswald font-bold text-gray-900 mb-4">OUR VISION</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To be a premier community organization that empowers the Telugu community to be successful and contributing members of the broader society while staying rooted in our rich cultural heritage.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="py-24">
                <div className="container mx-auto px-6 text-center">
                    <h4 className="text-pata-orange font-bold uppercase tracking-widest text-sm mb-2">Leadership</h4>
                    <h2 className="text-3xl font-oswald font-bold text-gray-900 mb-16">Executive Committee 2026</h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {committee.map((member, index) => (
                            <div key={index} className="group">
                                <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-100 group-hover:border-pata-orange transition-colors duration-300 relative bg-gray-50">
                                    <img
                                        src={`/images/committee/${member.img}`}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-all duration-300"
                                        onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                <p className="text-pata-green text-sm font-medium uppercase mt-1 tracking-wide">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
