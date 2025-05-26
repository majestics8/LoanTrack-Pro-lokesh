
import React from 'react';
import Link from 'next/link';

const About = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            {/* Hero Section */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-blue-600 mb-4">LoanTrack Pro</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Simple, powerful loan management for small lenders and chai fund collectors
                </p>
            </div>

            {/* App Overview */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">About This App</h2>
                <div className="space-y-4 text-gray-600">
                    <p>
                        LoanTrack Pro helps individuals and small businesses manage their loan portfolios with ease.
                        Originally created to help chai fund collectors track their customer loans, it's evolved into
                        a full-featured micro-lending solution.
                    </p>
                    <p>
                        Whether you're managing a few personal loans or dozens of customer accounts, our simple
                        interface makes tracking payments, interest, and due dates effortless.
                    </p>
                </div>
            </div>

            {/* Key Features */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center mb-3">
                        <div className="bg-blue-100 p-2 rounded-lg mr-3">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-800">Loan Management</h3>
                    </div>
                    <p className="text-gray-600">
                        Create and track loans with customer details, amounts, interest rates, and payment periods.
                        Automatic interest calculations save you time and reduce errors.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center mb-3">
                        <div className="bg-green-100 p-2 rounded-lg mr-3">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-800">Quick Search</h3>
                    </div>
                    <p className="text-gray-600">
                        Instantly find any loan by customer name or phone number. No more scrolling through long lists
                        to find the account you need.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center mb-3">
                        <div className="bg-amber-100 p-2 rounded-lg mr-3">
                            <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-800">Date Tracking</h3>
                    </div>
                    <p className="text-gray-600">
                        Clear visibility of loan start and end dates with automatic date formatting. Never miss a
                        payment deadline again.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-md p-6">
                    <div className="flex items-center mb-3">
                        <div className="bg-red-100 p-2 rounded-lg mr-3">
                            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-medium text-gray-800">Easy Management</h3>
                    </div>
                    <p className="text-gray-600">
                        Remove loans with a single click when they're paid off or cancelled. Keep your records clean
                        and up-to-date.
                    </p>
                </div>
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">How It Works</h2>
                <div className="space-y-6">
                    <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600 font-bold">1</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-800 mb-1">Add Loans</h3>
                            <p className="text-gray-600">
                                Enter customer details, loan amount, interest rate, and duration. The app automatically
                                calculates interest and total due amounts.
                            </p>
                        </div>
                    </div>

                    <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-600 font-bold">2</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-800 mb-1">Track Payments</h3>
                            <p className="text-gray-600">
                                View all active loans in one place with clear indicators of amounts, interest, and due dates.
                                Search by name or number to quickly find specific loans.
                            </p>
                        </div>
                    </div>

                    <div className="flex">
                        <div className="flex-shrink-0 mr-4">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-amber-100 text-amber-600 font-bold">3</div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium text-gray-800 mb-1">Settle Accounts</h3>
                            <p className="text-gray-600">
                                When loans are paid, simply delete the record to keep your dashboard clean and focused on
                                active accounts.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className="text-center bg-blue-50 rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-3">Ready to Simplify Your Lending?</h2>
                <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
                    Start managing your loans more efficiently today. No complicated setup - just simple, effective tracking.
                </p>
                <Link href={"/login"}>
                    <button
                        type="button"
                        className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                    >
                        Get Started Now
                    </button>
                </Link>
            </div>
        </div>
    );
}

export default About;

export const metadata = {
    title: "About - Get Me A Chai",
}

