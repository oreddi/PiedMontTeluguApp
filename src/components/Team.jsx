import React, { useState, useEffect } from 'react';
import sponsorsData from '../data/sponsorsData.json';
import { previousBoardsData, currentDirectors, currentTrustees } from '../data/boardData';

const Team = () => {
    // Tab State
    const [activeTab, setActiveTab] = useState('directors2026');
    const [previousTab, setPreviousTab] = useState('directors'); // Sub-tab for Previous Boards

    // 2026 Directors Data
    const directors2026 = currentDirectors;

    // 2026 Trustees Data
    const trustees2026 = currentTrustees;

    const chairman = trustees2026.find(m => m.isChairman);
    const otherTrustees = trustees2026.filter(m => !m.isChairman);

    const president = directors2026.find(m => m.isPresident);
    const otherDirectors = directors2026.filter(m => !m.isPresident);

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
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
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

            {/* Header Spacer */}
            <div className="pt-28"></div>

            <div className="container mx-auto px-4 pb-16">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content: Executive Committee (75%) */}
                    <div className="w-full lg:w-3/4 bg-white rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">

                        {/* Decorative Top Banner/Background */}
                        <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-r from-pata-orange/10 to-pata-red/10 z-0"></div>

                        <div className="p-6 md:p-10 relative z-10">

                            {/* Tabs Navigation */}
                            <div className="flex flex-wrap gap-3 mb-8 border-b border-gray-100 pb-6">
                                {['directors2026', 'trustees2026', 'previous'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`px-6 py-2.5 rounded-full font-oswald font-bold tracking-wide transition-all text-sm md:text-base ${activeTab === tab
                                            ? 'bg-gradient-to-r from-pata-red to-pata-orange text-white shadow-lg transform -translate-y-0.5'
                                            : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                                            }`}
                                    >
                                        {tab === 'directors2026' ? 'Board of Directors 2026' :
                                            tab === 'trustees2026' ? 'Board of Trustees' : 'Previous Boards'}
                                    </button>
                                ))}
                            </div>

                            {/* Content Area */}
                            <div className="min-h-[500px]">
                                {activeTab === 'directors2026' && (
                                    <div className="animate-fadeIn">
                                        {/* President Section (Top Center) */}
                                        {president && (
                                            <div className="flex justify-center mb-10">
                                                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden text-center max-w-[240px] w-full transform hover:scale-105 transition-transform duration-300 relative group">
                                                    <div className="h-2 bg-gradient-to-r from-pata-orange to-pata-red w-full"></div>
                                                    <div className="pt-6 pb-5 px-4">
                                                        <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-4 border-gray-50 shadow-md group-hover:border-pata-gold transition-colors">
                                                            <img
                                                                src={`/images/committee/${president.img}`}
                                                                alt={president.name}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                                            />
                                                        </div>
                                                        <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{president.name}</h3>
                                                        <p className="text-pata-red font-bold text-xs uppercase tracking-wider">{president.role}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Committee Grid - Colored Background Area */}
                                        <div className="bg-orange-50/50 rounded-2xl p-6 border border-orange-100/50">
                                            <h3 className="text-xl font-oswald text-gray-800 mb-6 pl-2 border-l-4 border-pata-gold uppercase">Committee Members</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                                {otherDirectors.map((member, index) => (
                                                    <div key={index} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-pata-orange/30 text-center p-5 flex flex-col items-center">
                                                        <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden border-2 border-gray-50 shadow-sm group-hover:border-pata-orange transition-colors duration-300">
                                                            <img
                                                                src={`/images/committee/${member.img}`}
                                                                alt={member.name}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                                            />
                                                        </div>
                                                        <h3 className="text-base font-bold text-gray-900 group-hover:text-pata-red transition-colors leading-tight mb-1">{member.name}</h3>
                                                        <p className="text-gray-500 font-medium text-xs uppercase tracking-wide">{member.role}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'trustees2026' && (
                                    <div className="animate-fadeIn">
                                        {/* Chairman Section */}
                                        {chairman && (
                                            <div className="flex justify-center mb-10">
                                                <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden text-center max-w-[240px] w-full transform hover:scale-105 transition-transform duration-300 relative group">
                                                    <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600 w-full"></div>
                                                    <div className="pt-6 pb-5 px-4">
                                                        <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden border-4 border-gray-50 shadow-md group-hover:border-blue-400 transition-colors">
                                                            <img
                                                                src={`/images/committee/${chairman.img}`}
                                                                alt={chairman.name}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                                            />
                                                        </div>
                                                        <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{chairman.name}</h3>
                                                        <p className="text-blue-600 font-bold text-xs uppercase tracking-wider">{chairman.role}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Trustees Grid */}
                                        <div className="bg-blue-50/50 rounded-2xl p-6 border border-blue-100/50">
                                            <h3 className="text-xl font-oswald text-gray-800 mb-6 pl-2 border-l-4 border-blue-500 uppercase">Board of Trustees</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 justify-center max-w-2xl mx-auto">
                                                {otherTrustees.map((member, index) => (
                                                    <div key={index} className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-200 text-center p-5 flex flex-col items-center">
                                                        <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden border-2 border-gray-50 shadow-sm group-hover:border-blue-300 transition-colors duration-300">
                                                            <img
                                                                src={`/images/committee/${member.img}`}
                                                                alt={member.name}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                                            />
                                                        </div>
                                                        <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight mb-1">{member.name}</h3>
                                                        <p className="text-gray-500 font-medium text-xs uppercase tracking-wide">{member.role}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* By-Laws Link */}
                                        <div className="mt-8 text-center">
                                            <a
                                                href="https://piedmonttelugu.org/Content/PageDocuments/by-laws-08012024113359.pdf"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-full transition-colors"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                                View PATA By-Laws
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'previous' && (
                                    <div className="animate-fadeIn">
                                        {/* Sub-Tabs for Previous Boards */}
                                        <div className="flex justify-center mb-8 gap-4">
                                            <button
                                                onClick={() => setPreviousTab('directors')}
                                                className={`px-6 py-2 rounded-full text-sm font-bold uppercase transition-colors ${previousTab === 'directors' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
                                            >
                                                Board of Directors
                                            </button>
                                            <button
                                                onClick={() => setPreviousTab('trustees')}
                                                className={`px-6 py-2 rounded-full text-sm font-bold uppercase transition-colors ${previousTab === 'trustees' ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
                                            >
                                                Board of Trustees
                                            </button>
                                        </div>

                                        <div className="space-y-12">
                                            {/* Data Listing */}
                                            {(previousTab === 'directors' ? previousBoardsData.previousDirectors : previousBoardsData.previousTrustees).map((yearData, idx) => (
                                                <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                                    <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                                                        <h3 className="text-xl font-oswald font-bold text-gray-800">{yearData.year} Leadership</h3>
                                                        <span className="bg-gray-200 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">{yearData.members.length} Members</span>
                                                    </div>
                                                    <div className="p-6">
                                                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                                                            {yearData.members.map((member, mIdx) => (
                                                                <div key={mIdx} className="flex flex-col items-center text-center group">
                                                                    <div className={`w-20 h-20 rounded-full overflow-hidden border-2 shadow-sm mb-3 transition-all duration-300 ${member.isLeader ? 'border-pata-gold w-24 h-24 ring-2 ring-gold/20' : 'border-gray-100 group-hover:border-gray-300'}`}>
                                                                        <img
                                                                            src={`/images/committee/${member.img}`}
                                                                            alt={member.name}
                                                                            className="w-full h-full object-cover"
                                                                            onError={(e) => { e.target.src = '/images/Home/pata-logo-circle.png' }}
                                                                        />
                                                                    </div>
                                                                    <h4 className={`font-bold leading-tight mb-1 text-sm ${member.isLeader ? 'text-gray-900 text-base' : 'text-gray-700'}`}>{member.name}</h4>
                                                                    <p className={`text-xs uppercase tracking-wide ${member.isLeader ? 'text-pata-gold font-bold' : 'text-gray-500'}`}>{member.role}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Sponsors (25%) */}
                    <div className="w-full lg:w-1/4">
                        <div className="sticky top-28 space-y-6">

                            {/* Sponsor Categories from Data */}
                            {sponsorsData.map((category, idx) => (
                                <SponsorRotator key={idx} category={category} />
                            ))}

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Team;
