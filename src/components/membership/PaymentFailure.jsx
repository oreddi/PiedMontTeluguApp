import React from 'react';
import { Link } from 'react-router-dom';

const PaymentFailure = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-open-sans">
            <div className="pt-20"></div>
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg text-center border border-red-100">
                <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-red-100 mb-6">
                    <svg className="h-12 w-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </div>
                <h2 className="mt-2 text-3xl font-extrabold text-gray-900 font-oswald uppercase">Payment Failed</h2>
                <div className="mt-2 text-sm text-gray-500">
                    <p>We encountered an issue processing your membership payment.</p>
                    <p className="mt-2 text-gray-600">Please verify your payment details or try again later. No charges were made to your account.</p>
                </div>
                <div className="mt-8 space-y-4">
                    <Link to="/membership" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pata-red hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 uppercase tracking-wide">
                        Try Again
                    </Link>
                    <Link to="/contact" className="block text-sm font-medium text-gray-500 hover:text-gray-900">
                        Contact Support
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PaymentFailure;
