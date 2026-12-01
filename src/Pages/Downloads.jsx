
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDownloads, deleteDownload } from '../Services/apiServices';

function Downloads() {

    const [downloads, setDownloads] = useState([]);

    useEffect(() => {
        const fetchDownloads = async () => {
            try {
                const response = await getDownloads();

                // Show latest downloads first
                setDownloads(response.data.reverse());

            } catch (error) {
                console.error("Error fetching downloads:", error);
            }
        };

        fetchDownloads();
    }, []);

    const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this download?"
    );

    if (confirmDelete) {
        try {
            await deleteDownload(id);

            setDownloads((prevDownloads) =>
                prevDownloads.filter((download) => download.id !== id)
            );

        } catch (error) {
            console.error("Error deleting download:", error);
        }
    }
};

    return (
        <div className="min-h-screen bg-slate-50 px-6 py-10">
            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">

                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">
                            Download History
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Access your downloaded invoices in one place.
                        </p>
                    </div>

                    <Link
                        to="/my-invoice"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium text-center transition"
                    >
                        <i className="bi bi-arrow-left mr-2"></i>
                        My Invoices
                    </Link>

                </div>

                {/* Total Downloads */}
                <div className="mt-6 bg-white border border-slate-100 shadow-sm rounded-xl p-6">
                    <p className="text-slate-500 font-medium">
                        Total Downloaded Invoices
                    </p>

                    <h2 className="text-3xl font-bold text-blue-600 mt-2">
                        {downloads.length}
                    </h2>
                </div>

                {/* Download Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

                    {downloads.length > 0 ? (

                        downloads.map((download) => (

                            <div
                                key={download.id}
                                className="bg-white rounded-xl shadow-sm border border-slate-100 p-4 hover:shadow-md transition"
                            >

                                {/* Preview Image */}
                                <div className="bg-slate-100 rounded-lg overflow-hidden">
                                    <img
                                        src={download.previewImage}
                                        alt={`Invoice ${download.invoiceNo}`}
                                        className="w-full h-64 object-contain"
                                    />
                                </div>

                                {/* Invoice Details */}
                                <div className="mt-4 space-y-2">

                                    <h3 className="text-lg font-bold text-slate-800">
                                        Invoice #{download.invoiceNo}
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Invoice Date: {download.invoiceDate}
                                    </p>

                                    <p className="text-sm text-slate-600">
                                        Customer: {download.customerName || "N/A"}
                                    </p>

                                    <p className="text-lg font-semibold text-slate-800">
                                        Amount: ₹
                                        {Number(download.totalAmount || 0).toLocaleString("en-IN")}
                                    </p>

                                </div>

                                {/* Download Again */}
                                <Link
                                    to={`/view/${download.invoiceId}`}
                                    state={{ download: true }}
                                    className="mt-5 flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
                                >
                                    <i className="bi bi-download"></i>
                                    Download Again
                                </Link>

                                <button
    onClick={() => handleDelete(download.id)}
    className="mt-3 w-full bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-lg font-medium transition"
>
    <i className="bi bi-trash mr-2"></i>
    Delete
</button>

                            </div>

                        ))

                    ) : (

                        <div className="col-span-full bg-white rounded-xl border border-slate-100 p-10 text-center">

                            <i className="bi bi-file-earmark-x text-4xl text-slate-400"></i>

                            <h3 className="text-lg font-semibold text-slate-700 mt-3">
                                No Downloads Yet
                            </h3>

                            <p className="text-slate-500 mt-2">
                                Your downloaded invoices will appear here.
                            </p>

                            <Link
                                to="/my-invoice"
                                className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg transition"
                            >
                                View My Invoices
                            </Link>

                        </div>

                    )}

                </div>

            </div>
        </div>
    );
}

export default Downloads;
