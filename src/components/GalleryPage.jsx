import React, { useState, useEffect } from 'react';
import sponsorsData from '../data/sponsorsData.json';

const GalleryPage = () => {
    const [activeTab, setActiveTab] = useState('photos');

    // Exact data extracted from https://piedmonttelugu.org/photo-gallery.html
    const photos = [
        // 2025
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/43-ugadi2025.jpeg',
            caption: 'Ugadi 2025',
            link: 'https://rajeshmatlaparthi.smugmug.com/Edited/Pata-2025/n-9szmHv'
        },

        // 2023
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/41-ugadi2023.jpeg',
            caption: 'Ugadi 2023',
            link: 'https://photos.app.goo.gl/1tZM4Dvmen7dwJtV7'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/40-bathukamma2023.jpeg',
            caption: 'Bathukamma 2023',
            link: 'https://drive.google.com/drive/folders/13gQnlj4ll6UaAWwGGy89azDazyxw08WJ?usp=sharing'
        },

        // 2022
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/37-ugadi2022.png',
            caption: 'Ugadi 2022',
            link: 'https://photos.app.goo.gl/NL1uD1DDHyCkNQvNA'
        },

        // 2021
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/35-patabonalu.jpeg',
            caption: 'Bonalu 2021',
            link: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/35-patabonalu.jpeg'
        },

        // 2018
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/29-patakidsculturalcontest2018.jpeg',
            caption: 'Kids Cultural Contest 2018',
            link: 'https://photos.google.com/share/AF1QipOaXnX4VTbYlLrMhKKvla77peoJpxHz1Q_67C_xr6H9Pn9wtdV1ng34fUQYz7jKmA?key=SGxtR0dmY19kbmd5cVZpNmFCWlBWU2hkc3l0V19R'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/38-fallpicnic2018.png',
            caption: 'Fall Picnic 2018',
            link: 'https://photos.google.com/u/5/share/AF1QipNxeCWmwzjHVE1v0Ryk_1mgTkLLJuKHRW12xadPNp35mwPtpRL0dc-O1s1iNTnW2g?key=dGowcmNVcXp1RmszaldfWGdzLVpqaDBQUGltMlh3'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/2-pataugadi.jpeg',
            caption: 'Ugadi 2018',
            link: 'https://photos.google.com/share/AF1QipP0rcGwM3_8FBCRlD-IOUrE55C5TCy6A8UzMqRSHQmNWFvhPDw7StGDFQc-S5HOdw?key=TWRpcWg2RFlCQzRmcTQ0Z0pzc2lUOUpaTzBvMnZ3'
        },

        // 2017
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/5-pataugadi2017.jpeg',
            caption: 'Ugadi 2017',
            link: 'https://photos.google.com/share/AF1QipNfP1TDCQq1pE7bo9_1r_OEgtvB2yVZD0wxKkodA83vFHwu2LsXbl53NLLgBMmEew?key=QkF4M3ZkQ2JCb1VtVFZ0d3Nxckc0YW5GMHo1a2ZR'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/9-patafallpicnic2017.jpeg',
            caption: 'Fall Picnic 2017',
            link: 'https://photos.google.com/share/AF1QipPBdOk9BV7y-VHF0f954Q9bHeqs-CriEpOrIdmaf4AL9DraHscSpYulB_1inQQudQ?key=WXRlM3M0cVpydFpFMXhRenVzT2NuYkZTWkpmaG1R'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/26-bathukamma2017.jpeg',
            caption: 'Bathukamma 2017',
            link: 'https://photos.google.com/share/AF1QipNnZjN4e9DDAZnyZitompzm-vHBAnTFT2lwDeEP6DCyjU7n197ddz4l8iAPrEPk4Q?key=Qjl3NVoySDU0VXpzZVdfaVAzbjk4UFBpMXdKeXdB'
        },

        // 2016
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/12-patafallpicnic2016.jpeg',
            caption: 'Fall Picnic 2016',
            link: 'https://photos.google.com/share/AF1QipMfuRmH67kW2jo8RnDy06A3Q2qAbp1HQ9kFZcpmTYkNh8QG9PY5v9DiCaIybeCmNw?key=bzljSDU3aGs2dTIwamg4YWZpYm5YSVp1NWJMZVBR'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/14-pataugadi2016part1.jpeg',
            caption: 'Ugadi 2016 - Part 1',
            link: 'https://kavindharma.smugmug.com/EventsPortraits/PATAUGADI/i-97JmVWC'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/17-pataugadi2016pat2.jpeg',
            caption: 'Ugadi 2016 - Part 2',
            link: 'https://kavindharma.smugmug.com/EventsPortraits/PATAUGADI/i-sxnXc2f/download'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/20-patakidsculturalcontest2016.jpeg',
            caption: 'Kids Cultural Contest 2016',
            link: 'https://photos.google.com/share/AF1QipMtdlqZxKJnLRjP0tYOtOncCT2GqFfNBMH_9_h-7_yP75rylIo3mG7ioyELEDeItg?key=SnJ1SzQ2NW42ektYbWs2UE80NlAtelBpcEV3VXNR'
        },
        {
            src: 'https://piedmonttelugu.org/Content/photogallery/normalphoto/23-bathukamma2016.jpeg',
            caption: 'Bathukamma 2016',
            link: 'https://photos.google.com/share/AF1QipO2fvyuvUBwtDFYidLwLE9TQkpx0a3vuBujFhef8_1DFQp1_CzWK1QwUEGMSd3Xyw?key=LUFFeE1sNnNTRjhZMU5SUlBnSU5US2JCTXRlVlZR'
        },
    ];

    // Exact data extracted from https://piedmonttelugu.org/video-gallery.html
    const videos = [
        { id: 'K1FR3caxJSs', title: 'Sankranthi 2024' },
        { id: 'nXVXjXhnlfg', title: 'Sankranthi 2023' },

        // Ugadi 2023 Collection
        { id: 'nN1BG6Y60Aw', title: 'Ugadi 2023 - Promo' },
        { id: 'BaCgPv4yCoc', title: 'Ugadi 2023 - Part 31' },
        { id: 'Y6YQ2WGQJ1U', title: 'Ugadi 2023 - Part 29' },
        { id: 'zH8hWVtUrk8', title: 'Ugadi 2023 - Part 28' },
        { id: 'RYVRchUj24k', title: 'Ugadi 2023 - Part 27' },
        { id: 'Qn-xSVKzJsM', title: 'Ugadi 2023 - Part 26' },
        { id: '5IeCxIcRSpY', title: 'Ugadi 2023 - Part 25' },
        { id: 'DX-gDShV7AA', title: 'Ugadi 2023 - Part 24' },
        { id: 'svdnJ7AhGZI', title: 'Ugadi 2023 - Part 23' },
        { id: 'NZ7cfxuPIsM', title: 'Ugadi 2023 - Part 22' },
        { id: 'dxzXhn-z2XQ', title: 'Ugadi 2023 - Part 21' },
        { id: '7FZWMu9yQ8Y', title: 'Ugadi 2023 - Part 20' },
        { id: 'VnemXawVYZQ', title: 'Ugadi 2023 - Part 19' },
        { id: '4cBE8PyNNX4', title: 'Ugadi 2023 - Part 18' },
        { id: 'gr-l5IwLYxY', title: 'Ugadi 2023 - Part 17' },
        { id: '4bYpGisYbdA', title: 'Ugadi 2023 - Part 16' },
        { id: 'ifZvICIfC4A', title: 'Ugadi 2023 - Part 15' },
        { id: 'cDqBJS4b_4A', title: 'Ugadi 2023 - Part 14' },
        { id: 'RBXnNij3e3M', title: 'Ugadi 2023 - Part 13' },
        { id: 'IPkk6fsp5jk', title: 'Ugadi 2023 - Part 12' },
        { id: 'e9VhssxSi1g', title: 'Ugadi 2023 - Part 11' },
        { id: 'rw-JbOMJiWM', title: 'Ugadi 2023 - Part 10' },
        { id: 'cW7_FtQfwbY', title: 'Ugadi 2023 - Part 9' },
        { id: 'DQuapbZ2xmI', title: 'Ugadi 2023 - Part 8' },
        { id: '-xgMncicWgw', title: 'Ugadi 2023 - Part 7' },
        { id: 'o5BNwvC5yrQ', title: 'Ugadi 2023 - Part 6' },
        { id: 'CuJmP8-NUTk', title: 'Ugadi 2023 - Part 5' },
        { id: 'fQdOrFLmXlI', title: 'Ugadi 2023 - Highlights' },
        { id: 'GRgi5PStMvg', title: 'Ugadi 2023 - Part 4' },
        { id: '_g5cz6O9N50', title: 'Ugadi 2023 - Part 3' },
        { id: 'B0403JWSufI', title: 'Ugadi 2023 - Part 2' },
        { id: 'WYY3FDikRKk', title: 'Ugadi 2023 - Part 1' },

        { id: 'lQv09LzN0S8', title: 'Bathukamma 2023' },
        { id: 'cULSwPRa4vw', title: 'Volleyball 2023' },
        { id: 'CA2LRDn5Wh0', title: 'Tennis 2023' },
        { id: 'CxrGWtAc8hE', title: 'Sankranthi 2022' },
    ];

    // Internal Component for rotating ads within a category (Same as in EventsPage.jsx)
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
                {/* Small Header Component */}
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl font-oswald text-gray-800 uppercase">Media Gallery</h2>
                    <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                {/* Tab Navigation */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white p-1 rounded-full shadow-md inline-flex">
                        <button
                            onClick={() => setActiveTab('photos')}
                            className={`px-8 py-3 rounded-full font-bold uppercase tracking-wide transition-all ${activeTab === 'photos' ? 'bg-pata-gold text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            Photos
                        </button>
                        <button
                            onClick={() => setActiveTab('videos')}
                            className={`px-8 py-3 rounded-full font-bold uppercase tracking-wide transition-all ${activeTab === 'videos' ? 'bg-pata-gold text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                        >
                            Videos
                        </button>
                    </div>
                </div>

                {/* 75/25 Split Layout */}
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Main Content (75%) */}
                    <div className="w-full lg:w-3/4">
                        {/* Photos Grid */}
                        {activeTab === 'photos' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
                                {photos.map((photo, index) => (
                                    <div key={index} className="flex flex-col">
                                        {/* Link/Title above the image */}
                                        <a
                                            href={photo.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-base font-bold text-pata-red hover:text-red-800 hover:underline mb-2 uppercase font-oswald tracking-wide truncate"
                                            title={photo.caption}
                                        >
                                            {photo.caption}
                                        </a>

                                        {/* Image Container */}
                                        <a
                                            href={photo.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-md cursor-pointer border border-gray-200 block"
                                        >
                                            <img
                                                src={photo.src}
                                                alt={photo.caption}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                onError={(e) => {
                                                    e.target.src = 'https://via.placeholder.com/600x400?text=PATA+Event';
                                                }}
                                            />
                                            {/* Hover Overlay with Icon */}
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                <div className="bg-white/90 p-3 rounded-full shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300">
                                                    <svg className="w-6 h-6 text-pata-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Videos Grid */}
                        {activeTab === 'videos' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
                                {videos.map((video, index) => (
                                    <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 group hover:shadow-xl transition-shadow duration-300">
                                        <div className="aspect-video bg-black relative">
                                            <iframe
                                                width="100%"
                                                height="100%"
                                                src={`https://www.youtube.com/embed/${video.id}`}
                                                title={video.title}
                                                frameBorder="0"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                                loading="lazy"
                                                className="w-full h-full"
                                            ></iframe>
                                        </div>
                                        <div className="p-3 bg-white">
                                            <h3 className="font-bold text-gray-800 text-sm truncate uppercase font-oswald tracking-wide" title={video.title}>
                                                {video.title}
                                            </h3>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sidebar: Sponsors (25%) */}
                    <div className="w-full lg:w-1/4">
                        <div className="sticky top-28 space-y-6">
                            <div className="bg-pata-red text-white text-center py-3 rounded-t-xl mb-0 shadow-sm z-10 relative">
                                <h3 className="text-lg font-oswald font-bold uppercase tracking-wide">Our Sponsors</h3>
                            </div>

                            {/* Rotating Ads Categories */}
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

export default GalleryPage;

