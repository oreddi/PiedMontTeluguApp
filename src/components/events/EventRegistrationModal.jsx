import React, { useEffect } from 'react';

const EventRegistrationModal = ({ isOpen, onClose, eventTitle, formUrl }) => {
    // Prevent scrolling behind modal
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    // If no specific form URL is provided, use a default or show error
    // For now, we'll assume a default PATA generic form if none provided
    const defaultFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeZr1CArxeVGASd_xVh8DCaqvgWBTxiRj58qWfxnPTFbHaz5g/viewform?usp=publish-editor"; // Replaced with a real example or placeholder

    // In a real implementation with pre-filing:
    // We would replace 'ENTRY_ID_FOR_EVENT_NAME' with the actual eventTitle
    // const finalUrl = formUrl ? formUrl.replace('EVENT_NAME_PLACEHOLDER', encodeURIComponent(eventTitle)) : defaultFormUrl;

    const finalUrl = formUrl || "https://docs.google.com/forms/d/e/1FAIpQLSeZr1CArxeVGASd_xVh8DCaqvgWBTxiRj58qWfxnPTFbHaz5g/viewform?usp=publish-editor";

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[90vh] animate-fadeIn">

                {/* Header */}
                <div className="bg-pata-red text-white px-6 py-4 flex items-center justify-between shrink-0">
                    <div>
                        <h2 className="text-xl font-oswald font-bold uppercase tracking-wide">Event Registration</h2>
                        <p className="text-white/80 text-sm mt-0.5">Registering for: <span className="font-bold text-pata-gold">{eventTitle}</span></p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>

                {/* Iframe Container */}
                <div className="flex-1 w-full bg-gray-50 relative">
                    {/* Loading Spinner (covered by iframe instantly usually, but good to have) */}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                        Loading Form...
                    </div>

                    <iframe
                        src={finalUrl}
                        width="640"
                        height="800"
                        frameBorder="0"
                        marginHeight="0"
                        marginWidth="0"
                        className="w-full h-full absolute inset-0"
                        title="Event Registration Form"
                    >
                        Loading...
                    </iframe>
                </div>
            </div>
        </div>
    );
};

export default EventRegistrationModal;
