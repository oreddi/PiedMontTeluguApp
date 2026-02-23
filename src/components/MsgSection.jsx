import React from 'react';

const MsgSection = () => {
    return (
        <section className="bg-white py-20 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-pata-red/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-pata-gold/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-5xl mx-auto">

                    {/* Modern Asymmetrical Card */}
                    <div className="flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">

                        {/* Left: Image & Title Column */}
                        <div className="md:w-1/4 bg-gradient-to-b from-pata-red to-pata-orange p-8 flex flex-col items-center justify-center text-center text-white relative">
                            {/* Pattern Overlay */}
                            <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-10 mix-blend-overlay"></div>

                            <div className="relative z-10">
                                <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-4 border-white/30 shadow-lg mx-auto mb-4 p-1 bg-white/10 backdrop-blur-sm">
                                    <img
                                        src="/images/committee/7-ravigutti.jpeg"
                                        alt="Ravi Gutti"
                                        className="w-full h-full rounded-full object-cover"
                                        onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                    />
                                </div>
                                <h3 className="text-2xl font-oswald font-bold tracking-wide mb-1">Ravi Gutti</h3>
                                <div className="h-0.5 w-12 bg-white/50 mx-auto my-3"></div>
                                <p className="text-sm font-medium uppercase tracking-widest opacity-90">PATA President 2026</p>
                            </div>
                        </div>

                        {/* Right: Message Content */}
                        <div className="md:w-3/4 p-8 md:p-12 flex flex-col justify-center relative bg-white">
                            <svg className="absolute top-8 left-8 w-16 h-16 text-gray-100 -z-0 transform -translate-x-2 -translate-y-2" fill="currentColor" viewBox="0 0 32 32">
                                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.552-7.104 6.624-9.024L25.864 4z" />
                            </svg>

                            <h2 className="text-3xl font-oswald text-gray-900 mb-6 relative z-10">Welcome to PATA</h2>

                            <div className="relative z-10">
                                <p className="text-gray-600 text-lg leading-loose font-open-sans italic mb-6">
                                    "గత 10 సంవత్సరాలుగా పాటా సభ్యుడిగా ఉంటూ పీడిమాంట్ ఏరియా తెలుగు చేపట్టిన ఎన్నో స్వచ్చంద సేవల లో పాల్గొని మీ అందరి సహాయ సహకారాలతో ఈ నూతన సంవత్సరానికి రెండవ సారి అధ్యక్షుడిగా ఎన్నుకోబడినందుకు కృతజ్ఞతలతో సుఖ్రితాలతో నా సభ్యత్వ నమస్కారాలు..."
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="h-px bg-pata-red w-12"></div>
                                    <span className="font-oswald font-bold text-pata-red">Serving with Dedication</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default MsgSection;
