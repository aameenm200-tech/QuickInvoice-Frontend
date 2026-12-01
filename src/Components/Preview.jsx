
import React from 'react'

function Preview({ invoiceDetails, templateId = 1 }) {

    const isModern = templateId === 1;
    const isMinimal = templateId === 2;
    const isClassic = templateId === 3;

    const getItemAmount = (item) =>
        Number(item.qty || 0) * Number(item.unitPrice || 0);

    const subtotal = invoiceDetails.items.reduce(
        (total, item) => total + getItemAmount(item), 0
    );

    const formatCurrency = (amount) =>
        Number(amount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    const accent = isClassic
        ? "text-gray-900"
        : isMinimal
        ? "text-slate-700"
        : "text-blue-600";

    const tableHeader = isClassic
        ? "bg-gray-800 text-white"
        : isMinimal
        ? "bg-slate-100 text-slate-800"
        : "bg-blue-600 text-white";

    const sectionBackground = isClassic
        ? "bg-gray-100"
        : isMinimal
        ? "bg-slate-50"
        : "bg-blue-50";

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className={`border rounded-lg p-5 sm:p-8 ${
                isClassic
                    ? "bg-white border-gray-800 font-serif"
                    : isMinimal
                    ? "bg-white border-slate-100"
                    : "bg-white border-blue-200"
            }`}>

                {/* Header */}
                <div className={`flex justify-between items-start border-b pb-6 mb-6 ${
                    isClassic ? "border-gray-800" : "border-slate-200"
                }`}>

                    <div>
                        <h2 className={`text-2xl font-bold ${accent}`}>
                            QUICKINVOICE
                        </h2>
                        <p className="text-xs text-slate-500 mt-1">
                            Professional Invoice
                        </p>
                    </div>

                    <div className="text-right">
                        <h1 className="text-3xl font-bold text-slate-800">
                            INVOICE
                        </h1>
                        <p className="text-sm text-slate-500 mt-1">
                            # {invoiceDetails.invoiceNo || "—"}
                        </p>
                    </div>

                </div>

                {/* Business and Customer */}
                <div className="grid grid-cols-2 gap-6 mb-8">

                    <div>
                        <h3 className={`text-xs font-bold uppercase mb-3 ${accent}`}>
                            From
                        </h3>
                        <h4 className="font-semibold text-slate-800">
                            {invoiceDetails.businessName || "Business Name"}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                            {invoiceDetails.businessEmail}
                        </p>
                        <p className="text-xs text-slate-500">
                            {invoiceDetails.businessPhone}
                        </p>
                        <p className="text-xs text-slate-500">
                            {invoiceDetails.businessAddress}
                        </p>
                    </div>

                    <div>
                        <h3 className={`text-xs font-bold uppercase mb-3 ${accent}`}>
                            Bill To
                        </h3>
                        <h4 className="font-semibold text-slate-800">
                            {invoiceDetails.customerName || "Customer Name"}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                            {invoiceDetails.customerEmail}
                        </p>
                        <p className="text-xs text-slate-500">
                            {invoiceDetails.customerPhone}
                        </p>
                        <p className="text-xs text-slate-500">
                            {invoiceDetails.customerAddress}
                        </p>
                    </div>

                </div>

                {/* Dates */}
                <div className={`grid grid-cols-2 gap-4 rounded-lg p-4 mb-8 ${sectionBackground}`}>
                    <div>
                        <p className="text-xs text-slate-500">Invoice Date</p>
                        <p className="text-sm font-semibold text-slate-800 mt-1">
                            {invoiceDetails.invoiceDate || "—"}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">Due Date</p>
                        <p className="text-sm font-semibold text-slate-800 mt-1">
                            {invoiceDetails.dueDate || "—"}
                        </p>
                    </div>
                </div>

                {/* Items */}
                <div className="mb-8 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className={tableHeader}>
                                <th className="p-3">Item Description</th>
                                <th className="p-3 text-center">Qty</th>
                                <th className="p-3 text-right">Price</th>
                                <th className="p-3 text-right">Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            {invoiceDetails.items.map((item) => (
                                <tr key={item.id} className="border-b border-slate-200">
                                    <td className="p-3 text-slate-700">{item.itemDesc}</td>
                                    <td className="p-3 text-center text-slate-600">{item.qty}</td>
                                    <td className="p-3 text-right text-slate-600">
                                        ₹{formatCurrency(item.unitPrice || 0)}
                                    </td>
                                    <td className="p-3 text-right font-medium text-slate-800">
                                        ₹{formatCurrency(getItemAmount(item))}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totals */}
                <div className="flex justify-end mb-8">
                    <div className="w-full sm:w-1/2 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Subtotal</span>
                            <span className="font-medium text-slate-800">
                                ₹{formatCurrency(subtotal)}
                            </span>
                        </div>

                        <div className="border-t border-slate-200 pt-3 flex justify-between">
                            <span className="font-bold text-slate-800">Grand Total</span>
                            <span className={`text-xl font-bold ${accent}`}>
                                ₹{formatCurrency(subtotal)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-200 pt-5 text-center">
                    <h3 className="text-sm font-semibold text-slate-800">
                        Thank You For Your Business!
                    </h3>
                    <p className="text-xs text-slate-500 mt-2">
                        We appreciate your trust and look forward to working with you again.
                    </p>
                </div>

            </div>
        </div>
    )
}

export default Preview
