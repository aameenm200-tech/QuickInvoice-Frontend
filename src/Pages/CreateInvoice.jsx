import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import Preview from '../Components/Preview';
import { saveInvoice } from '../Services/apiServices';

import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

function CreateInvoice() {

    const location = useLocation();
    const templateId = location.state?.templateId;
    const navigate = useNavigate();

    // stepper

    const steps = [
        "Business Details",
        "Customer Details",
        "Invoice Information",
        "Items / Products"
    ];
    const [activeStep, setActiveStep] = useState(0);

    const [invoiceDetails, setInvoiceDetails] = useState({
        templateId: templateId || 1,
        businessName: "",
        businessEmail: "",
        businessPhone: "",
        businessAddress: "",
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        customerAddress: "",
        invoiceNo: "",
        invoiceDate: "",
        dueDate: "",
        status: "pending",
        items: [
            {
                id: 1,
                itemDesc: "",
                qty: "",
                unitPrice: ""
            }
        ]
    });

    const handleItemChange = (id, field, value) => {
        setInvoiceDetails({
            ...invoiceDetails,
            items: invoiceDetails.items.map((item) =>
                item.id === id
                    ? { ...item, [field]: value }
                    : item
            )
        });
    };

    // Add button Function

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


    const getItemAmount = (item) => {
        return Number(item.qty) * Number(item.unitPrice);
    };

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

    const handleFinish = async () => {

        const allItemsFilled = invoiceDetails.items.every(item =>
        item.itemDesc && item.qty && item.unitPrice
    );

    if (!allItemsFilled) {
        alert("Please fill all item details");
        return;
    }
    
        try {
            const response = await saveInvoice(invoiceDetails);

            console.log("Invoice saved:", response.data);

            navigate("/my-invoice");

        } catch (error) {
            console.error("Error saving invoice:", error);
            alert("Failed to save invoice. Please try again.");
        }
    };



    return (
        <div className="min-h-screen bg-slate-50 px-6 py-10">

            {/* Page Heading */}
            <div className="max-w-7xl mx-auto mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    Create Invoice
                </h1>
                <p className="text-slate-500 mt-2">
                    Fill in the details to generate your invoice.
                </p>
            </div>

            {/* Main Layout */}
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">

                {/* Invoice Form */}
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <h2 className="text-xl font-semibold mb-6">
                        Invoice Details
                    </h2>

                    <Stepper activeStep={activeStep} alternativeLabel>
                        {steps.map((label, index) => (
                            <Step key={label} completed={activeStep > index}>
                                <StepLabel>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>

                    {activeStep == 0 && (
                        <>

                            {/* Business Details */}

                            <h3 className="font-semibold mb-4">
                                Your Business Details
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Business Name
                                    </label>
                                    <input value={invoiceDetails.businessName} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, businessName: e.target.value })}
                                        type="text"
                                        placeholder="Enter business name"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>
                                    <input value={invoiceDetails.businessEmail} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, businessEmail: e.target.value })}
                                        type="email"
                                        placeholder="Enter email address"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Phone Number
                                    </label>
                                    <input value={invoiceDetails.businessPhone} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, businessPhone: e.target.value })}
                                        type="tel"
                                        placeholder="Enter phone number"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Business Address
                                    </label>
                                    <input value={invoiceDetails.businessAddress} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, businessAddress: e.target.value })}
                                        type="text"
                                        placeholder="Enter business address"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                            </div>
                        </>
                    )}


                    {activeStep == 1 && (
                        <>
                            {/* Customer Details */}
                            <h3 className="font-semibold mb-4">
                                Customer Details
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Customer Name
                                    </label>
                                    <input value={invoiceDetails.customerName} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, customerName: e.target.value })}
                                        type="text"
                                        placeholder="Enter customer name"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Email Address
                                    </label>
                                    <input value={invoiceDetails.customerEmail} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, customerEmail: e.target.value })}
                                        type="email"
                                        placeholder="Enter customer email"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Phone Number
                                    </label>
                                    <input value={invoiceDetails.customerPhone} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, customerPhone: e.target.value })}
                                        type="tel"
                                        placeholder="Enter customer phone"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Customer Address
                                    </label>
                                    <input value={invoiceDetails.customerAddress} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, customerAddress: e.target.value })}
                                        type="text"
                                        placeholder="Enter customer address"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                            </div>
                        </>
                    )}
                    {/* Invoice Information */}

                    {activeStep == 2 && (
                        <>

                            <h3 className="font-semibold mb-4">
                                Invoice Information
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Invoice Number
                                    </label>
                                    <input value={invoiceDetails.invoiceNo} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, invoiceNo: e.target.value })}
                                        type="text"
                                        placeholder="e.g. INV-001"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Invoice Date
                                    </label>
                                    <input value={invoiceDetails.invoiceDate} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, invoiceDate: e.target.value })}
                                        type="date"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Due Date
                                    </label>
                                    <input value={invoiceDetails.dueDate} onChange={(e) => setInvoiceDetails({ ...invoiceDetails, dueDate: e.target.value })}
                                        type="date"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2">
                                        Payment Status
                                    </label>

                                    <select
                                        value={invoiceDetails.status}
                                        onChange={(e) =>
                                            setInvoiceDetails({
                                                ...invoiceDetails,
                                                status: e.target.value
                                            })
                                        }
                                        className="w-full border border-slate-300 rounded-lg px-4 py-3"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="paid">Paid</option>
                                    </select>
                                </div>

                            </div>
                        </>
                    )}

                    {/* Items */}
                    {activeStep == 3 && (
                        <>
                            <h3 className="font-semibold mb-4">
                                Items / Products
                            </h3>

                            {/* Items / Products */}

                            <div className="max-h-90 overflow-y-auto px-2 space-y-4">

                                {invoiceDetails.items.map((item, index) => (

                                    <div key={item.id} className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Item Description
                                            </label>
                                            <input value={item.itemDesc}
                                                onChange={(e) =>
                                                    handleItemChange(item.id, "itemDesc", e.target.value)
                                                }
                                                type="text"
                                                placeholder="Enter item name"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Quantity
                                            </label>
                                            <input value={item.qty}
                                                onChange={(e) =>
                                                    handleItemChange(item.id, "qty", e.target.value)
                                                }
                                                type="number"
                                                placeholder="Enter quantity"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Unit Price (₹)
                                            </label>
                                            <input value={item.unitPrice}
                                                onChange={(e) =>
                                                    handleItemChange(item.id, "unitPrice", e.target.value)
                                                }
                                                type="number"
                                                placeholder="Enter price"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium mb-2">
                                                Amount (₹)
                                            </label>
                                            <input value={getItemAmount(item)}
                                                type="number"
                                                placeholder="Calculated amount"
                                                readOnly
                                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 rounded-lg outline-none"
                                            />
                                        </div>

                                    </div>
                                ))}
                            </div>
                            <button onClick={addItem}
                                type="button"
                                className="mt-5 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                            >
                                + Add Item
                            </button>
                        </>
                    )}

                    <div className="flex justify-between mt-8">

                        <button
                            type="button"
                            disabled={activeStep === 0}
                            onClick={() => setActiveStep(activeStep - 1)}
                            className="px-6 py-3 border rounded-lg disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                if (activeStep === steps.length - 1) {
                                    handleFinish();
                                } else {
                                    handleNext();
                                }
                            }}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg"
                        >
                            {activeStep === steps.length - 1 ? "Finish" : "Next"}
                        </button>

                    </div>
                </div>



                {/* Invoice Preview */}

                <Preview
    invoiceDetails={invoiceDetails}
    templateId={templateId}
/>

            </div>
        </div>
    )
}

export default CreateInvoice
