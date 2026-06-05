import React from 'react';

const ConsultationForm = () => {
    return (
        <div className="max-w-sm mx-auto my-6 p-4 bg-white rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold text-center mb-4">Get a Free Consultation!</h2>
            <form className="space-y-3">
                <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                    type="text"
                    placeholder="Contact Number"
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <select
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <option value="">Internal Audit</option>
                    <option value="external-audit">External Audit</option>
                    <option value="tax-consultancy">Tax Consultancy</option>
                    <option value="financial-planning">Financial Planning</option>
                </select>
                <textarea
                    placeholder="Message"
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    rows="3"
                ></textarea>
                <button
                    type="submit"
                    className="w-full p-2 bg-blue-900 text-white rounded hover:bg-blue-800"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default ConsultationForm;
