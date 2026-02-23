import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Team from './components/Team';
import Membership from './components/membership/Membership';
import EventsPage from './components/events/EventsPage';
import SponsorsPage from './components/SponsorsPage';
import GalleryPage from './components/GalleryPage';

import MembershipRegistration from './components/membership/MembershipRegistration';
import PaymentSuccess from './components/membership/PaymentSuccess';
import PaymentFailure from './components/membership/PaymentFailure';

import ContactUs from './components/ContactUs';

import Donate from './components/Donate';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen font-open-sans">
                <Header />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/committee" element={<Team />} />
                        <Route path="/membership" element={<Membership />} />
                        <Route path="/register" element={<MembershipRegistration />} />
                        <Route path="/payment-success" element={<PaymentSuccess />} />
                        <Route path="/payment-failed" element={<PaymentFailure />} />
                        <Route path="/events" element={<EventsPage />} />
                        <Route path="/gallery" element={<GalleryPage />} />
                        <Route path="/sponsors" element={<SponsorsPage />} />
                        <Route path="/contact" element={<ContactUs />} />
                        <Route path="/donate-now.html" element={<Donate />} /> {/* Legacy URL support */}
                        <Route path="/donate" element={<Donate />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
