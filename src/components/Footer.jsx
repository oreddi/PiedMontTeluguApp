import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            <footer className="bg-gray-50 pt-16 pb-12 text-gray-800 border-t border-gray-200">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">

                        {/* Brand & Links */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <img src="/images/Home/pata-logo-small.png" alt="PATA" className="w-16 h-16 object-contain" />
                                <div>
                                    <h3 className="font-oswald font-bold text-xl text-pata-red leading-none">PATA</h3>
                                    <p className="text-xs text-gray-600 uppercase tracking-widest font-bold">Greensboro, NC</p>
                                </div>
                            </div>

                            <ul className="space-y-2 font-semibold">
                                {[
                                    { name: 'Events', link: '/events' },
                                    { name: 'Our Team', link: '/committee' },
                                    { name: 'Sponsors', link: '/sponsors' },
                                    { name: 'Gallery', link: '/gallery' },
                                    { name: 'Become a Sponsor', link: '/contact' }, // Assuming contact for now as there's no specific page
                                    { name: 'Contact Us', link: '/contact' }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link to={item.link} className="flex items-center hover:text-pata-red hover:translate-x-1 transition-all duration-300 text-sm">
                                            <span className="text-pata-gold mr-2">›</span>
                                            {item.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h3 className="text-lg font-bold text-pata-red mb-6 border-b-2 border-pata-gold pb-2 inline-block">Connect With Us</h3>

                            <p className="mb-6 font-medium leading-relaxed">
                                Piedmont Area Telugu Association (PATA)<br />
                                Greensboro, North Carolina.
                            </p>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-pata-red">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-600 uppercase font-bold">Email Us</p>
                                    <a href="mailto:pata@piedmonttelugu.org" className="text-gray-900 font-bold hover:text-pata-red">pata@piedmonttelugu.org</a>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                {[
                                    { color: 'bg-[#1877f2]', hover: 'hover:bg-blue-700', link: 'https://www.facebook.com/piedmonttelugu', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' }, // Facebook
                                    { color: 'bg-[#ff0000]', hover: 'hover:bg-red-700', link: 'https://www.youtube.com/@patacultural4765', icon: 'M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z' }, // YouTube
                                    { color: 'bg-[#E1306C]', hover: 'hover:bg-pink-700', link: 'https://www.instagram.com/patacomity/', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' }, // Instagram
                                    { color: 'bg-black', hover: 'hover:bg-gray-800', link: 'https://twitter.com/piedmonttelugu', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' } // X (Twitter)
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md hover:scale-110 hover:shadow-lg transition-all duration-300 ${social.color} ${social.hover}`}
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d={social.icon} /></svg>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h3 className="text-lg font-bold text-pata-red mb-6 border-b-2 border-pata-gold pb-2 inline-block">Stay Updated</h3>

                            <p className="mb-4 text-sm font-medium">Join our newsletter to receive updates on upcoming events and community news.</p>

                            <form className="mb-6" onSubmit={(e) => { e.preventDefault(); alert('Subscribed!'); }}>
                                <div className="flex flex-col gap-2">
                                    <input
                                        type="email"
                                        placeholder="your-email@example.com"
                                        className="w-full bg-white px-4 py-3 border-2 border-pata-gold rounded focus:outline-none focus:ring-2 focus:ring-pata-red"
                                        required
                                    />
                                    <button type="submit" className="bg-pata-red text-white font-bold px-4 py-3 rounded hover:bg-red-800 transition-colors shadow-sm uppercase tracking-wider">
                                        Subscribe
                                    </button>
                                </div>
                            </form>

                            <div className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                                <div className="w-8 h-8 rounded-full bg-[#1877f2] flex items-center justify-center text-white font-bold">
                                    f
                                </div>
                                <div>
                                    <p className="text-xs text-gray-800 font-bold">Like our Facebook Page</p>
                                    <p className="text-[10px] text-gray-500">214 likes</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </footer>

            <div className="bg-slate-900 text-gray-400 py-6 text-center border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <p className="text-sm font-medium">© 2026 Piedmont Area Telugu Association. All rights reserved.</p>
                </div>
            </div>
        </>
    );
};

export default Footer;
