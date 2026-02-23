import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const Donate = () => {
    const navigate = useNavigate();

    // PayPal Client ID (Same as Membership)
    const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID || "test";

    const [amount, setAmount] = useState('50.00');
    const [customAmount, setCustomAmount] = useState('');
    const [isCustom, setIsCustom] = useState(false);
    const [donorInfo, setDonorInfo] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [paymentError, setPaymentError] = useState(null);

    const handleAmountSelect = (val) => {
        setAmount(val);
        setIsCustom(false);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e) => {
        const val = e.target.value;
        setCustomAmount(val);
        setAmount(val);
        setIsCustom(true);
    };

    const handleInputChange = (e) => {
        setDonorInfo({ ...donorInfo, [e.target.name]: e.target.value });
    };

    const getRefinedAmount = () => {
        return parseFloat(amount).toFixed(2);
    };

    return (
        <PayPalScriptProvider options={{
            "client-id": PAYPAL_CLIENT_ID,
            components: "buttons",
            currency: "USD"
        }}>
            <div className="bg-gray-50 min-h-screen py-12 font-open-sans">
                <div className="container mx-auto px-4 max-w-3xl">
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">

                        {/* Header */}
                        <div className="bg-gradient-to-r from-pata-red to-pata-orange py-8 px-8 text-center text-white">
                            <h2 className="text-3xl font-oswald font-bold uppercase tracking-wide mb-2">
                                Support Our Community
                            </h2>
                            <p className="text-white/90">Your generous donation helps us organize events and sustain our vibrant Telugu community.</p>
                        </div>

                        <div className="p-8">

                            {/* Amount Selection */}
                            <div className="mb-8">
                                <label className="block text-gray-700 font-bold mb-4 uppercase text-sm tracking-wider">Select Donation Amount</label>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                    {['50.00', '100.00', '200.00'].map((val) => (
                                        <button
                                            key={val}
                                            onClick={() => handleAmountSelect(val)}
                                            className={`py-3 rounded-lg font-bold border-2 transition-all ${amount === val && !isCustom
                                                    ? 'bg-pata-red border-pata-red text-white shadow-md'
                                                    : 'bg-white border-gray-200 text-gray-600 hover:border-pata-red hover:text-pata-red'
                                                }`}
                                        >
                                            ${Math.floor(val)}
                                        </button>
                                    ))}
                                    <button
                                        onClick={() => { setIsCustom(true); setAmount(customAmount || ''); }}
                                        className={`py-3 rounded-lg font-bold border-2 transition-all ${isCustom
                                                ? 'bg-white border-pata-red text-pata-red ring-2 ring-pata-red/20'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-pata-red hover:text-pata-red'
                                            }`}
                                    >
                                        Custom
                                    </button>
                                </div>

                                {isCustom && (
                                    <div className="relative animate-fadeIn">
                                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-bold">$</span>
                                        <input
                                            type="number"
                                            placeholder="Enter amount"
                                            className="w-full pl-8 pr-4 py-3 border-2 border-pata-red rounded-lg focus:outline-none focus:ring-4 focus:ring-pata-red/10 font-bold text-gray-800"
                                            value={customAmount}
                                            onChange={handleCustomAmountChange}
                                            min="1"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Donor Details */}
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Your Details (Optional)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Full Name"
                                        className="p-3 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition"
                                        onChange={handleInputChange}
                                    />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email Address"
                                        className="p-3 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition"
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <textarea
                                    name="message"
                                    placeholder="Leave a message or special instruction..."
                                    rows="2"
                                    className="w-full mt-4 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition"
                                    onChange={handleInputChange}
                                ></textarea>
                            </div>

                            {/* PayPal Section */}
                            <div className="border-t border-gray-200 pt-6">
                                <h3 className="text-center text-gray-600 font-bold mb-6">
                                    Donate <span className="text-2xl text-gray-900 font-oswald text-pata-red">${getRefinedAmount() || '0.00'}</span> securely via PayPal
                                </h3>

                                {paymentError && (
                                    <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">
                                        {paymentError}
                                    </div>
                                )}

                                {parseFloat(amount) > 0 ? (
                                    <div className="max-w-md mx-auto relative z-0">
                                        <PayPalButtons
                                            style={{ layout: "vertical", shape: "rect", label: "donate" }}
                                            forceReRender={[amount]}
                                            createOrder={(data, actions) => {
                                                return actions.order.create({
                                                    purchase_units: [
                                                        {
                                                            description: 'PATA Donation',
                                                            amount: {
                                                                value: getRefinedAmount()
                                                            },
                                                            payee: {
                                                                email_address: "treasurer@piedmonttelugu.org"
                                                            }
                                                        }
                                                    ]
                                                });
                                            }}
                                            onApprove={(data, actions) => {
                                                return actions.order.capture().then((details) => {
                                                    navigate('/payment-success', {
                                                        state: {
                                                            details,
                                                            type: 'donation',
                                                            amount: getRefinedAmount()
                                                        }
                                                    });
                                                });
                                            }}
                                            onError={(err) => {
                                                console.error("PayPal Error:", err);
                                                setPaymentError("There was an issue processing your donation. Please try again.");
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <p className="text-center text-red-500 font-bold">Please enter a valid donation amount.</p>
                                )}
                            </div>

                            <div className="text-center mt-6 text-xs text-gray-500">
                                <p>Piedmont Area Telugu Association is a 501(c)(3) non-profit organization.</p>
                                <p>Your donation may be tax-deductible.</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </PayPalScriptProvider>
    );
};

export default Donate;
