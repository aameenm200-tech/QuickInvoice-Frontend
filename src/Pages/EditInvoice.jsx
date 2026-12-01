
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import { getInvoiceById, updateInvoice } from '../Services/apiServices';

function EditInvoice() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [invoiceDetails, setInvoiceDetails] = useState({});
    const [activeStep, setActiveStep] = useState(0);

    const [loading, setLoading] = useState(true);

    const steps = [
        "Business Details",
        "Customer Details",
        "Invoice Information",
        "Items / Products"
    ];

    // Fetch existing invoice
    useEffect(() => {

        const fetchInvoice = async () => {

            try {

                const response = await getInvoiceById(id);

                setInvoiceDetails(response.data);

            } catch (error) {

                console.error("Error fetching invoice:", error);
                alert("Unable to load invoice.");

            } finally {

                setLoading(false);

            }

        };

        fetchInvoice();

    }, [id]);


    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setInvoiceDetails({
            ...invoiceDetails,
            [name]: value
        });

    };


    // Handle item changes
    const handleItemChange = (index, e) => {

        const { name, value } = e.target;

        const updatedItems = [...invoiceDetails.items];

        updatedItems[index] = {
            ...updatedItems[index],
            [name]: value
        };

        setInvoiceDetails({
            ...invoiceDetails,
            items: updatedItems
        });

    };


    // Add new item
    const addItem = () => {

        const newItem = {
            id: Date.now(),
            itemDesc: "",
            qty: "",
            unitPrice: ""
        };

        setInvoiceDetails({
            ...invoiceDetails,
            items: [...invoiceDetails.items, newItem]
        });

    };


    // Remove item
    const removeItem = (index) => {

        const updatedItems = invoiceDetails.items.filter(
            (_, i) => i !== index
        );

        setInvoiceDetails({
            ...invoiceDetails,
            items: updatedItems
        });

    };


    // Calculate total
    const totalAmount = (invoiceDetails.items || []).reduce(
        (total, item) => {
            return total +
                Number(item.qty) * Number(item.unitPrice);
        },
        0
    );


    const handleNext = () => {

        if (activeStep === 0) {
            if (
                !invoiceDetails.businessName ||
                !invoiceDetails.businessEmail ||
                !invoiceDetails.businessPhone ||
                !invoiceDetails.businessAddress
            ) {
                alert("Please fill all business details");
                return;
            }
        }

        if (activeStep === 1) {
            if (
                !invoiceDetails.customerName ||
                !invoiceDetails.customerEmail ||
                !invoiceDetails.customerPhone ||
                !invoiceDetails.customerAddress
            ) {
                alert("Please fill all customer details");
                return;
            }
        }

        if (activeStep === 2) {
            if (
                !invoiceDetails.invoiceNo ||
                !invoiceDetails.invoiceDate ||
                !invoiceDetails.dueDate
            ) {
                alert("Please fill all invoice information");
                return;
            }
        }

        setActiveStep(activeStep + 1);
    };


    // Update invoice
    const handleUpdate = async () => {

        const allItemsFilled = invoiceDetails.items.every(item =>
            item.itemDesc && item.qty && item.unitPrice
        );

        if (!allItemsFilled) {
            alert("Please fill all item details");
            return;
        }

        try {

            await updateInvoice(id, invoiceDetails);

            alert("Invoice updated successfully!");

            navigate("/my-invoice");

        } catch (error) {

            console.error("Error updating invoice:", error);
            alert("Failed to update invoice.");

        }

    };


    if (loading) {
        return <p className="text-center mt-10">Loading invoice...</p>;
    }


    if (!invoiceDetails.id) {
        return <p className="text-center mt-10">Invoice not found.</p>;
    }


    return (

        <div className="min-h-screen bg-slate-50 p-6">

            <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-sm">

                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    Edit Invoice
                </h1>


                {/* Stepper */}

                <Stepper activeStep={activeStep} alternativeLabel>

                    {steps.map((label, index) => (

                        <Step key={label} completed={activeStep > index}>
                            <StepLabel>{label}</StepLabel>
                        </Step>

                    ))}

                </Stepper>


                {/* Business Details */}

                {activeStep === 0 && (

                    <div className="grid md:grid-cols-2 gap-5 mt-8">

                        <div>
                            <label className="block mb-2">Business Name</label>
                            <input
                                type="text"
                                name="businessName"
                                value={invoiceDetails.businessName || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Business Email</label>
                            <input
                                type="email"
                                name="businessEmail"
                                value={invoiceDetails.businessEmail || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Business Phone</label>
                            <input
                                type="text"
                                name="businessPhone"
                                value={invoiceDetails.businessPhone || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Business Address</label>
                            <textarea
                                name="businessAddress"
                                value={invoiceDetails.businessAddress || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                    </div>

                )}


                {/* Customer Details */}

                {activeStep === 1 && (

                    <div className="grid md:grid-cols-2 gap-5 mt-8">

                        <div>
                            <label className="block mb-2">Customer Name</label>
                            <input
                                type="text"
                                name="customerName"
                                value={invoiceDetails.customerName || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Customer Email</label>
                            <input
                                type="email"
                                name="customerEmail"
                                value={invoiceDetails.customerEmail || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Customer Phone</label>
                            <input
                                type="text"
                                name="customerPhone"
                                value={invoiceDetails.customerPhone || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Customer Address</label>
                            <textarea
                                name="customerAddress"
                                value={invoiceDetails.customerAddress || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                    </div>

                )}


                {/* Invoice Information */}

                {activeStep === 2 && (

                    <div className="grid md:grid-cols-2 gap-5 mt-8">

                        <div>
                            <label className="block mb-2">Invoice Number</label>
                            <input
                                type="text"
                                name="invoiceNo"
                                value={invoiceDetails.invoiceNo || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Invoice Date</label>
                            <input
                                type="date"
                                name="invoiceDate"
                                value={invoiceDetails.invoiceDate || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                value={invoiceDetails.dueDate || ""}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />
                        </div>

                        <div>
                            <label className="block mb-2">Payment Status</label>
                            <select
                                name="status"
                                value={invoiceDetails.status || "pending"}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            >
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                            </select>
                        </div>

                    </div>

                )}


                {/* Items / Products */}

                {activeStep === 3 && (

                    <div className="mt-8">

                        {invoiceDetails.items.map((item, index) => (

                            <div
                                key={item.id}
                                className="grid md:grid-cols-4 gap-4 mb-5 items-end"
                            >

                                <div>
                                    <label className="block mb-2">Description</label>
                                    <input
                                        type="text"
                                        name="itemDesc"
                                        value={item.itemDesc || ""}
                                        onChange={(e) => handleItemChange(index, e)}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2">Quantity</label>
                                    <input
                                        type="number"
                                        name="qty"
                                        value={item.qty || ""}
                                        onChange={(e) => handleItemChange(index, e)}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2">Unit Price</label>
                                    <input
                                        type="number"
                                        name="unitPrice"
                                        value={item.unitPrice || ""}
                                        onChange={(e) => handleItemChange(index, e)}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeItem(index)}
                                    className="bg-red-100 text-red-600 p-3 rounded-lg"
                                >
                                    Remove
                                </button>

                            </div>

                        ))}


                        <button
                            type="button"
                            onClick={addItem}
                            className="bg-blue-100 text-blue-600 px-5 py-3 rounded-lg"
                        >
                            + Add Item
                        </button>


                        <div className="text-right mt-8 text-xl font-bold">
                            Total: ₹{totalAmount.toLocaleString("en-IN")}
                        </div>

                    </div>

                )}


                {/* Navigation Buttons */}

                <div className="flex justify-between mt-10">

                    <button
                        type="button"
                        disabled={activeStep === 0}
                        onClick={() => setActiveStep(activeStep - 1)}
                        className="px-6 py-3 bg-gray-200 rounded-lg disabled:opacity-50"
                    >
                        Previous
                    </button>


                    <button
                        type="button"
                        onClick={() => {

                            if (activeStep === steps.length - 1) {
                                handleUpdate();
                            } else {
                                handleNext();
                            }

                        }}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg"
                    >
                        {activeStep === steps.length - 1 ? "Update Invoice" : "Next"}
                    </button>

                </div>

            </div>

        </div>

    );

}

export default EditInvoice;
