import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const PaymentSuccess = () => {
    const location = useLocation();
    const { type, amount, details } = location.state || {};

    const isDonation = type === 'donation';
    const transactionId = details?.id || `PATA-${Math.floor(Math.random() * 1000000)}`;

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-open-sans">
            <div className="pt-20"></div>
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg text-center border border-green-100">
                <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 mb-6">
                    <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                </div>

                <h2 className="mt-2 text-3xl font-extrabold text-gray-900 font-oswald uppercase">
                    {isDonation ? 'Donation Successful!' : 'Membership Successful!'}
                </h2>

                <div className="mt-2 text-sm text-gray-500">
                    <p>Thank you for {isDonation ? 'your generous contribution to' : 'becoming a member of'} PATA.</p>
                    <p className="mt-2 text-gray-600">
                        Your payment {amount ? `of $${amount} ` : ''}has been verified and processed successfully.
                        A confirmation email has been sent to your registered email address.
                    </p>
                </div>

                <div className="mt-8 space-y-4">
                    <p className="text-xs text-gray-400">Transaction ID: {transactionId}</p>
                    <Link to="/" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 uppercase tracking-wide">
                        Return to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentSuccess;
