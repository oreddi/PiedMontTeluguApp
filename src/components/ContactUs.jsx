import React, { useState, useEffect } from 'react';
import sponsorsData from '../data/sponsorsData.json';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Placeholder for EmailJS or backend integration
        setStatus('sending');
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    // Sponsor Rotator Logic (Shared across Gallery/Events)
    const [currentSponsorIndex, setCurrentSponsorIndex] = useState(0);
    const allSponsors = sponsorsData.flatMap(cat => cat.items);

    useEffect(() => {
        if (allSponsors.length === 0) return;
        const interval = setInterval(() => {
            setCurrentSponsorIndex((prev) => (prev + 1) % allSponsors.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [allSponsors.length]);

    const SponsorRotator = () => {
        if (allSponsors.length === 0) return null;
        const sponsor = allSponsors[currentSponsorIndex];
        return (
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-100 text-center">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Our Sponsors</h4>
                <div className="h-48 flex items-center justify-center mb-4 p-2">
                    <img
                        src={sponsor.image}
                        alt={sponsor.alt}
                        className="max-w-full max-h-full object-contain transition-opacity duration-500"
                    />
                </div>
                <a
                    href={sponsor.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 bg-gray-900 text-white text-xs font-bold rounded hover:bg-pata-red transition-colors"
                >
                    Visit Website
                </a>
            </div>
        );
    };

    return (
        <div className="bg-white min-h-screen font-open-sans">
            {/* Title Bar - Matches Gallery/Events */}
            <div className="bg-gray-100 py-3 border-b border-gray-200">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-3">
                        <h2 className="text-xl md:text-2xl font-oswald text-gray-800 uppercase tracking-tight">Contact Us</h2>
                        <div className="h-0.5 grow bg-pata-red/20 hidden md:block"></div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Main Content (75%) */}
                    <div className="lg:w-3/4">
                        <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden grid grid-cols-1 md:grid-cols-2">
                            {/* Left Side: Contact Info */}
                            <div className="bg-gray-900 text-white p-8 flex flex-col justify-between">
                                <div>
                                    <h2 className="text-2xl font-oswald font-bold uppercase mb-6 text-pata-gold">Get in Touch</h2>
                                    <p className="text-gray-300 mb-8 leading-relaxed text-sm">
                                        PATA is dedicated to serving the Telugu community in the Piedmont area.
                                        Feel free to contact us via email or mail.
                                    </p>

                                    <div className="space-y-6">
                                        <div className="flex items-start gap-4">
                                            <div className="bg-pata-red/20 p-3 rounded-full text-pata-red">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-base">Mailing Address</h3>
                                                <p className="text-gray-400 text-sm">P.O. Box 2974</p>
                                                <p className="text-gray-400 text-sm">Cumming, GA 30028</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-pata-red/20 p-3 rounded-full text-pata-red">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-base">Email Us</h3>
                                                <a href="mailto:info@piedmonttelugu.org" className="text-gray-400 hover:text-white transition-colors text-sm">info@piedmonttelugu.org</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10">
                                    <h3 className="text-sm font-bold mb-4 text-pata-gold uppercase tracking-wider">Follow Us</h3>
                                    <div className="flex gap-4">
                                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-pata-red transition-all group">
                                            <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Contact Form */}
                            <div className="p-8">
                                <h2 className="text-2xl font-oswald font-bold uppercase mb-6 text-gray-800">Send a Message</h2>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Your Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                className="w-full px-4 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-pata-red focus:border-pata-red outline-none transition-all bg-gray-50"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="w-full px-4 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-pata-red focus:border-pata-red outline-none transition-all bg-gray-50"
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            required
                                            className="w-full px-4 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-pata-red focus:border-pata-red outline-none transition-all bg-gray-50"
                                            placeholder="Membership Inquiry"
                                            value={formData.subject}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wider">Message</label>
                                        <textarea
                                            name="message"
                                            required
                                            rows="4"
                                            className="w-full px-4 py-2 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-pata-red focus:border-pata-red outline-none transition-all bg-gray-50"
                                            placeholder="How can we help you?"
                                            value={formData.message}
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'sending' || status === 'success'}
                                        className={`w-full py-3 rounded font-bold text-white uppercase tracking-wider transition-all transform hover:scale-[1.02] active:scale-[0.98] ${status === 'success' ? 'bg-green-600' : 'bg-pata-red hover:bg-red-700'}`}
                                    >
                                        {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Map Section */}
                        <div className="mt-8 bg-white p-2 rounded-xl border border-gray-100 shadow-lg">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d105913.76625243477!2d-84.22729930776106!3d34.19639556819446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f59ad124a91a9b%3A0x62916c5e26374e2d!2sCumming%2C%20GA!5e0!3m2!1sen!2sus!4v1683838290000!5m2!1sen!2sus"
                                width="100%"
                                height="350"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="PATA Location"
                                className="rounded-lg shadow-inner"
                            ></iframe>
                        </div>
                    </div>

                    {/* Sidebar (25%) */}
                    <aside className="lg:w-1/4 space-y-6">
                        <SponsorRotator />

                        {/* Quick Links / Info Card */}
                        <div className="bg-pata-green text-white p-6 rounded-xl shadow-lg">
                            <h4 className="text-lg font-oswald font-bold uppercase mb-4 border-b border-white/20 pb-2">Why Contact Us?</h4>
                            <ul className="text-sm space-y-3">
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                    Membership Questions
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                    Event Sponsorships
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                    Volunteering Opportunities
                                </li>
                                <li className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                    Community Support
                                </li>
                            </ul>
                        </div>
                    </aside>

                </div>
            </div>
        </div>
    );
};

export default ContactUs;

