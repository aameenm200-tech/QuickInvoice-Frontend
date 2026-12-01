
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Templates() {
    const navigate = useNavigate();

    const templates = [
        {
            id: 1,
            name: "Modern Blue",
            description: "A clean and professional invoice design.",
            color: "bg-blue-50",
            heading: "text-blue-600",
            line: "bg-blue-500",
        },
        {
            id: 2,
            name: "Minimal Clean",
            description: "A simple and elegant invoice design.",
            color: "bg-slate-100",
            heading: "text-slate-800",
            line: "bg-slate-800",
        },
        {
            id: 3,
            name: "Classic",
            description: "A traditional design for business invoices.",
            color: "bg-gray-100",
            heading: "text-gray-900",
            line: "bg-gray-700",
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50 px-6 py-12">

            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-slate-800">
                    Choose Your Perfect Template
                </h1>
                <p className="text-slate-500 mt-3">
                    Select a professional design for your next invoice.
                </p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {templates.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition"
                    >

                        {/* Invoice Design Preview */}
                        <div className={`${item.color} h-72 rounded-xl flex items-center justify-center p-4 mb-5`}>
                            <div className="bg-white w-full max-w-[230px] h-full shadow-md rounded-sm p-5">

                                {/* Invoice Heading */}
                                <div className="flex justify-between items-start mb-5">
                                    <div>
                                        <h3 className={`text-sm font-bold ${item.heading}`}>
                                            INVOICE
                                        </h3>
                                        <p className="text-[7px] text-gray-400 mt-1">
                                            # INV-001
                                        </p>
                                    </div>
                                    <div className={`w-8 h-8 rounded ${item.line} opacity-90`}></div>
                                </div>

                                {/* Business Details */}
                                <div className="flex justify-between mb-5">
                                    <div className="space-y-1">
                                        <div className="h-1.5 w-16 bg-gray-400 rounded"></div>
                                        <div className="h-1 w-12 bg-gray-200 rounded"></div>
                                        <div className="h-1 w-14 bg-gray-200 rounded"></div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="h-1.5 w-14 bg-gray-400 rounded"></div>
                                        <div className="h-1 w-12 bg-gray-200 rounded"></div>
                                        <div className="h-1 w-10 bg-gray-200 rounded"></div>
                                    </div>
                                </div>

                                {/* Table Heading */}
                                <div className={`${item.line} h-5 rounded-sm flex items-center px-2 justify-between`}>
                                    <div className="h-1 w-12 bg-white rounded"></div>
                                    <div className="h-1 w-6 bg-white rounded"></div>
                                    <div className="h-1 w-8 bg-white rounded"></div>
                                </div>

                                {/* Table Rows */}
                                {[1, 2, 3].map((row) => (
                                    <div key={row} className="flex justify-between items-center py-2 border-b border-gray-100 px-2">
                                        <div className="h-1 w-16 bg-gray-200 rounded"></div>
                                        <div className="h-1 w-5 bg-gray-200 rounded"></div>
                                        <div className="h-1 w-8 bg-gray-300 rounded"></div>
                                    </div>
                                ))}

                                {/* Total */}
                                <div className="flex justify-end mt-4">
                                    <div className="w-20 space-y-2">
                                        <div className="h-1 w-full bg-gray-200 rounded"></div>
                                        <div className={`h-2 w-full ${item.line} rounded`}></div>
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 mt-5 pt-2">
                                    <div className="h-1 w-20 bg-gray-200 rounded mx-auto"></div>
                                </div>
                            </div>
                        </div>

                        {/* Template Details */}
                        <h2 className="text-xl font-semibold text-slate-800">
                            {item.name}
                        </h2>

                        <p className="text-sm text-slate-500 mt-2">
                            {item.description}
                        </p>

                        <button
                            onClick={() =>
                                navigate("/create-invoice", {
                                    state: { templateId: item.id },
                                })
                            }
                            className="w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
                        >
                            Use Template
                        </button>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default Templates;
