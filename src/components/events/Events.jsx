
import { Link } from 'react-router-dom';
import EventSlider from './EventSlider';
import { upcomingEvents } from '../../data/eventsData';

const Events = () => {
    // Data for the slider use shared data

    return (
        <section className="bg-gray-50 py-16">
            <div className="container mx-auto px-4">
                {/* Header Removed as per request */}


                {/* Event Slider */}
                <div className="w-full">
                    <EventSlider events={upcomingEvents} />
                </div>

                <div className="mt-10 text-center relative z-10">
                    <Link to="/events" className="inline-block border-2 border-orange-600 text-orange-600 font-bold py-2 px-8 rounded-full hover:bg-orange-600 hover:text-white transition-all uppercase text-sm tracking-wider shadow-sm">
                        View Event Calendar
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Events;
