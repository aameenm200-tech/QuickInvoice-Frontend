
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getInvoices, deleteInvoice } from "../Services/apiServices";
import { FaEye } from 'react-icons/fa6';
import { FaEdit } from 'react-icons/fa';
import { RiDeleteBin6Line } from 'react-icons/ri';

function MyInvoice() {

    const [invoices, setInvoices] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    // Fetch invoices
    useEffect(() => {
        const fetchInvoices = async () => {
            try {
                const response = await getInvoices();
                setInvoices(response.data);
            } catch (error) {
                console.error("Error fetching invoices:", error);
            }
        };

        fetchInvoices();
    }, []);

    // Summary calculations
    const paidInvoices = invoices.filter(
        (invoice) => invoice.status === "paid"
    );

    const pendingInvoices = invoices.filter(
        (invoice) => !invoice.status || invoice.status === "pending"
    );

    // Search and filter
    const filteredInvoices = invoices.filter((invoice) => {

        const search = searchTerm.toLowerCase();

        const matchesSearch =
            String(invoice.invoiceNo || "").toLowerCase().includes(search) ||
            String(invoice.customerName || "").toLowerCase().includes(search);

        const matchesStatus =
            statusFilter === "all" ||
            (statusFilter === "paid" && invoice.status === "paid") ||
            (statusFilter === "pending" &&
                (!invoice.status || invoice.status === "pending"));

        return matchesSearch && matchesStatus;
    });

    // Delete invoice
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this invoice?"
        );

        if (confirmDelete) {
            try {
                await deleteInvoice(id);

                setInvoices((prevInvoices) =>
                    prevInvoices.filter((invoice) => invoice.id !== id)
                );

                alert("Invoice deleted successfully!");

            } catch (error) {
                console.error("Error deleting invoice:", error);
                alert("Failed to delete invoice.");
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 px-6 py-10">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    <h1 className="text-3xl font-bold text-slate-800">
                        My Invoices
                    </h1>

                    <Link
                        to="/templates"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition text-center"
                    >
                        + Create New Invoice
                    </Link>

                </div>

                <p className="text-slate-500 mt-2">
                    Manage and track all your invoices in one place.
                </p>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                        <p className="text-sm text-slate-500">
                            Total Invoices
                        </p>
                        <h2 className="text-3xl font-bold text-blue-600 mt-2">
                            {invoices.length}
                        </h2>
                    </div>

                    <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                        <p className="text-sm text-slate-500">
                            Paid Invoices
                        </p>
                        <h2 className="text-3xl font-bold text-green-600 mt-2">
                            {paidInvoices.length}
                        </h2>
                    </div>

                    <div className="bg-orange-50 p-6 rounded-xl border border-orange-100">
                        <p className="text-sm text-slate-500">
                            Pending Invoices
                        </p>
                        <h2 className="text-3xl font-bold text-orange-600 mt-2">
                            {pendingInvoices.length}
                        </h2>
                    </div>

                </div>

                {/* Search and Filter */}
                <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 mt-8">

                    <div className="flex flex-col sm:flex-row gap-4 justify-between">

                        {/* Search */}
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search by invoice number or customer name..."
                            className="w-full sm:flex-1 border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Status Filter */}
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="all">All Status</option>
                            <option value="paid">Paid</option>
                            <option value="pending">Pending</option>
                        </select>

                    </div>

                    <p className="text-sm text-slate-500 mt-3">
                        Showing {filteredInvoices.length} of {invoices.length} invoices
                    </p>

                </div>

                {/* Invoice List */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-100 mt-6 overflow-hidden">

                    <div className="p-5 border-b border-slate-100">
                        <h2 className="text-lg font-semibold text-slate-800">
                            All Invoices
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                            View and manage your invoices.
                        </p>
                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-50">
                                <tr className="text-sm text-slate-500">
                                    <th className="px-5 py-4 font-medium">Invoice No.</th>
                                    <th className="px-5 py-4 font-medium">Customer</th>
                                    <th className="px-5 py-4 font-medium">Date</th>
                                    <th className="px-5 py-4 font-medium">Amount</th>
                                    <th className="px-5 py-4 font-medium">Status</th>
                                    <th className="px-5 py-4 font-medium">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {filteredInvoices.map((invoice) => {

                                    const subtotal = (invoice.items || []).reduce(
                                        (total, item) => {
                                            return total +
                                                Number(item.qty || 0) *
                                                Number(item.unitPrice || 0);
                                        },
                                        0
                                    );

                                    return (
                                        <tr
                                            key={invoice.id}
                                            className="text-sm text-slate-700"
                                        >

                                            <td className="px-5 py-4 font-medium">
                                                {invoice.invoiceNo}
                                            </td>

                                            <td className="px-5 py-4">
                                                {invoice.customerName}
                                            </td>

                                            <td className="px-5 py-4">
                                                {invoice.invoiceDate}
                                            </td>

                                            <td className="px-5 py-4 font-medium">
                                                ₹{subtotal.toLocaleString("en-IN")}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                        invoice.status === "paid"
                                                            ? "bg-green-100 text-green-600"
                                                            : "bg-orange-100 text-orange-600"
                                                    }`}
                                                >
                                                    {invoice.status === "paid"
                                                        ? "Paid"
                                                        : "Pending"}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">

                                                    {/* View */}
                                                    <Link
                                                        to={`/view/${invoice.id}`}
                                                        title="View"
                                                        className="bg-blue-500 p-2 rounded text-white"
                                                    >
                                                        <FaEye className="text-xl" />
                                                    </Link>

                                                    {/* Edit */}
                                                    <Link
                                                        to={`/edit-invoice/${invoice.id}`}
                                                        title="Edit"
                                                        className="bg-yellow-500 p-2 rounded text-white"
                                                    >
                                                        <FaEdit className="text-xl" />
                                                    </Link>

                                                    {/* Delete */}
                                                    <button
                                                        onClick={() => handleDelete(invoice.id)}
                                                        title="Delete"
                                                        className="bg-red-500 p-2 rounded text-white"
                                                    >
                                                        <RiDeleteBin6Line className="text-xl" />
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })}

                                {/* No Results */}
                                {filteredInvoices.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-10 text-slate-500"
                                        >
                                            No invoices found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default MyInvoice;
