import React from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
    return (
        <section className="bg-white py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-oswald text-gray-900 uppercase">Media Gallery</h2>
                    <div className="w-24 h-1 bg-pata-orange mx-auto mt-2 mb-4"></div>
                    <p className="text-gray-500 max-w-2xl mx-auto">Relive the moments through our captured photos and videos.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Left Side: Photo Gallery */}
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-oswald text-gray-800 border-l-4 border-pata-red pl-3">Photo Gallery</h3>
                            <Link to="/gallery" className="text-sm font-bold text-pata-red hover:text-red-800 mb-0">View All Photos →</Link>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {['photo1.jpg', 'photo2.jpg', 'photo3.jpg', 'photo4.jpg'].map((img, index) => (
                                <Link key={index} to="/gallery" className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative group cursor-pointer shadow-sm border border-gray-200 block">
                                    <img
                                        src={`/images/gallery/${img}`}
                                        alt={`Gallery Photo ${index + 1}`}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Video Gallery */}
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-oswald text-gray-800 border-l-4 border-pata-red pl-3">Video Gallery</h3>
                            <Link to="/gallery" className="text-sm font-bold text-pata-red hover:text-red-800 mb-0">View All Videos →</Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { thumb: 'sankranthi-2024-thumb.jpg', link: 'https://www.youtube.com/watch?v=K1FR3caxJSs', time: '4:32' },
                                { thumb: 'promo-thumb.jpg', link: 'https://www.youtube.com/watch?v=nN1BG6Y60Aw', time: '1:15' },
                                { thumb: 'video3-thumb.jpg', link: 'https://www.youtube.com/watch?v=BaCgPv4yCoc', time: '3:45' },
                                { thumb: 'video4-thumb.jpg', link: 'https://www.youtube.com/watch?v=Y6YQ2WGQJ1U', time: '2:50' }
                            ].map((video, index) => (
                                <a key={index} href={video.link} target="_blank" rel="noopener noreferrer" className="aspect-video bg-black rounded-lg overflow-hidden relative cursor-pointer group shadow-lg hover:shadow-2xl transition-all border border-gray-800 block">
                                    <img
                                        src={`/images/videos/${video.thumb}`}
                                        alt="Video Thumbnail"
                                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/300x200?text=Video+Thumbnail'; // Fallback
                                        }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                                        </div>
                                    </div>
                                    {/* Time Badge */}
                                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                                        {video.time}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="text-center mt-12 md:hidden">
                    <Link to="/gallery" className="px-8 py-3 bg-white text-gray-900 font-bold rounded shadow-md border border-gray-200 hover:bg-gray-50 hover:shadow-lg transition-all uppercase tracking-wide inline-block">
                        View All Media
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Gallery;
