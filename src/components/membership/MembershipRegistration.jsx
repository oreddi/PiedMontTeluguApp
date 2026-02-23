import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import ReCAPTCHA from "react-google-recaptcha";

const MembershipRegistration = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const selectedPlan = location.state?.plan;

    // Google ReCAPTCHA Test Site Key (Always works for testing)
    const TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

    // REPLACE WITH YOUR REAL PAYPAL CLIENT ID
    // If you leave this as "test", it might show an error or work in sandbox mode depending on PayPal's internal status for "test".
    // Best to use a real Sandbox Client ID from developer.paypal.com if you have one, or put your Live ID when ready.
    // Best to use a real Sandbox Client ID from developer.paypal.com if you have one, or put your Live ID when ready.
    const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID || "test";

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        spouseName: '',
        children: []
    });

    const [captchaToken, setCaptchaToken] = useState(null);
    const [paymentError, setPaymentError] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const addChild = () => {
        setFormData({ ...formData, children: [...formData.children, { name: '', age: '' }] });
    };

    const handleChildChange = (index, field, value) => {
        const newChildren = [...formData.children];
        newChildren[index][field] = value;
        setFormData({ ...formData, children: newChildren });
    };

    const removeChild = (index) => {
        const newChildren = formData.children.filter((_, i) => i !== index);
        setFormData({ ...formData, children: newChildren });
    };

    const onCaptchaChange = (token) => {
        setCaptchaToken(token);
    };

    // Clean price string to number for PayPal (remove $ and commas)
    const getPriceValue = () => {
        if (!selectedPlan?.price) return "0.00";
        return selectedPlan.price.replace(/[^0-9.]/g, '');
    };

    if (!selectedPlan) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h2 className="text-2xl text-red-600 font-bold">No plan selected!</h2>
                <button onClick={() => navigate('/membership')} className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                    Go Back to Membership
                </button>
            </div>
        );
    }

    return (
        <PayPalScriptProvider options={{
            "client-id": PAYPAL_CLIENT_ID,
            components: "buttons",
            currency: "USD"
        }}>
            <div className="bg-gray-50 min-h-screen py-20 font-open-sans">
                <div className="pt-4"></div>
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100">
                        <div className="bg-gradient-to-r from-pata-orange/10 to-pata-red/10 py-6 px-8">
                            <h2 className="text-2xl font-oswald font-bold uppercase tracking-wide text-gray-800">
                                Membership <span className="text-pata-red">Registration</span>
                            </h2>
                            <p className="text-gray-600 text-sm mt-1">Please fill in your details to proceed with the payment.</p>
                        </div>

                        <div className="p-8">
                            {/* Selected Plan Summary */}
                            <div className="mb-8 p-4 bg-gray-50 rounded-lg border border-gray-200 flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-gray-800 text-lg">{selectedPlan.title}</h3>
                                    <p className="text-gray-500 text-sm">{selectedPlan.duration}</p>
                                </div>
                                <div className="text-right">
                                    <span className={`text-2xl font-bold  text-blue-300`}>
                                        {selectedPlan.price}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {/* Personal Details */}
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Personal Details</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                                            <input type="text" name="firstName" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                                            <input type="text" name="lastName" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                            <input type="email" name="email" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                            <input type="tel" name="phone" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                        </div>
                                    </div>
                                </div>

                                {/* Address */}
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4 mt-8">Address</h3>
                                    <div className="grid grid-cols-1 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
                                            <input type="text" name="address" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                                                <input type="text" name="city" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                                                <input type="text" name="state" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Zip Code *</label>
                                                <input type="text" name="zip" required className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Family Details */}
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800 border-b pb-2 mb-4 mt-8">Family Details (Optional)</h3>
                                    <div className="grid grid-cols-1 gap-6 mb-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Spouse Name</label>
                                            <input type="text" name="spouseName" className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition" onChange={handleInputChange} />
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Children</label>
                                        {formData.children.map((child, index) => (
                                            <div key={index} className="flex gap-4 mb-2 items-center">
                                                <input
                                                    type="text"
                                                    placeholder="Child Name"
                                                    className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition"
                                                    value={child.name}
                                                    onChange={(e) => handleChildChange(index, 'name', e.target.value)}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Age"
                                                    className="w-20 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pata-red focus:border-red-500 outline-none transition"
                                                    value={child.age}
                                                    onChange={(e) => handleChildChange(index, 'age', e.target.value)}
                                                />
                                                <button type="button" onClick={() => removeChild(index)} className="text-red-500 hover:text-red-700 font-bold px-2">X</button>
                                            </div>
                                        ))}
                                        <button type="button" onClick={addChild} className="text-sm text-blue-600 hover:text-blue-800 font-semibold mt-1">+ Add Child</button>
                                    </div>
                                </div>

                                {/* ReCAPTCHA Google Widget */}
                                <div className="mb-6 flex flex-col items-center md:items-start">
                                    <ReCAPTCHA
                                        sitekey={TEST_SITE_KEY}
                                        onChange={onCaptchaChange}
                                    />
                                    {!captchaToken && (
                                        <p className="text-xs text-red-500 mt-2">Please verify you are human to proceed.</p>
                                    )}
                                </div>

                                {/* PayPal Buttons */}
                                <div className="pt-5 border-t border-gray-200">
                                    {paymentError && (
                                        <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-center">
                                            {paymentError}
                                        </div>
                                    )}

                                    <div className="relative z-0">
                                        <PayPalButtons
                                            style={{ layout: "vertical", shape: "rect", label: "pay" }}
                                            disabled={!captchaToken}
                                            forceReRender={[selectedPlan.price, captchaToken]}
                                            createOrder={(data, actions) => {
                                                return actions.order.create({
                                                    purchase_units: [
                                                        {
                                                            description: 'PATA Membership - ' + selectedPlan.title,
                                                            amount: {
                                                                value: getPriceValue()
                                                            }
                                                        }
                                                    ]
                                                });
                                            }}
                                            onApprove={(data, actions) => {
                                                return actions.order.capture().then((details) => {
                                                    // console.log("Transaction completed by " + details.payer.name.given_name);
                                                    navigate('/payment-success', { state: { details } });
                                                });
                                            }}
                                            onError={(err) => {
                                                console.error("PayPal Error:", err);
                                                setPaymentError("There was an issue processing your payment. Please try again.");
                                            }}
                                        />
                                    </div>

                                    {!captchaToken && (
                                        <div className="text-center text-sm text-gray-500 mt-2">
                                            Complete the captcha above to enable payment.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PayPalScriptProvider>
    );
};

export default MembershipRegistration;
