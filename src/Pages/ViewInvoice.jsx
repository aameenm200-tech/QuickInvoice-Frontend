
import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { getInvoiceById, saveDownload } from '../Services/apiServices';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas-pro';
import Preview from '../Components/Preview';

function ViewInvoice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [invoiceDetails, setInvoiceDetails] = useState({});
  const [loading, setLoading] = useState(true);
  const invoiceRef = useRef(null);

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

  useEffect(() => {
    if (!loading && location.state?.download) {
      handleDownload();

      navigate(location.pathname, {
        replace: true,
        state: null
      });
    }
  }, [loading, location.state]);

  const totalAmount = (invoiceDetails.items || []).reduce(
    (total, item) => {
      return total + Number(item.qty) * Number(item.unitPrice);
    },
    0
  );

  // Download function
  const handleDownload = async () => {
    try {
      const element = invoiceRef.current;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff"
      });

      // Same Cloudinary upload method as Resume Builder
      canvas.toBlob(async (imgFile) => {
        try {
          if (!imgFile) {
            throw new Error("Image creation failed");
          }

          // Create FormData
          const formData = new FormData();

          formData.append("file", imgFile);
          formData.append("upload_preset", "invoice-gen");

          // Upload image to Cloudinary
          const result = await fetch(
            "https://api.cloudinary.com/v1_1/zqkaduft/image/upload",
            {
              method: "POST",
              body: formData
            }
          );

          const serverData = await result.json();

          if (!result.ok) {
            throw new Error(
              serverData.error?.message || "Cloudinary upload failed"
            );
          }

          const previewImage = serverData.secure_url;

          console.log("Cloudinary URL:", previewImage);

          // Save download details in JSON Server
          await saveDownload({
            invoiceId: invoiceDetails.id,
            invoiceNo: invoiceDetails.invoiceNo,
            invoiceDate: invoiceDetails.invoiceDate,
            customerName: invoiceDetails.customerName,
            totalAmount: totalAmount,
            previewImage: previewImage,
            downloadedAt: new Date().toISOString()
          });

          // Generate PDF
          const imageData = canvas.toDataURL("image/png");

          const pdf = new jsPDF("p", "mm", "a4");

          const pdfWidth = pdf.internal.pageSize.getWidth();
          const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

          pdf.addImage(
            imageData,
            "PNG",
            0,
            0,
            pdfWidth,
            pdfHeight
          );

          pdf.save(`Invoice-${invoiceDetails.invoiceNo}.pdf`);

        } catch (error) {
          console.error("Download failed:", error);
          alert("Unable to download invoice. Please try again.");
        }
      }, "image/jpeg", 0.4);

    } catch (error) {
      console.error("Download failed:", error);
      alert("Unable to generate invoice image.");
    }
  };

  if (loading) {
    return <p className="text-center mt-10">Loading invoice...</p>;
  }

  if (!invoiceDetails.id) {
    return <p className="text-center mt-10">Invoice not found.</p>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 sm:px-6 py-10">

      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Invoice Details
            </h1>

            <p className="text-slate-500 mt-2">
              View your complete invoice information.
            </p>
          </div>

          <p className={`font-semibold mt-2 ${invoiceDetails.status === "paid"
              ? "text-green-600"
              : "text-orange-600"
            }`}>
            {invoiceDetails.status === "paid" ? "Paid" : "Pending"}
          </p>

        </div>

      {/* Invoice Document */}
<div ref={invoiceRef}>
    <Preview
        invoiceDetails={invoiceDetails}
        templateId={invoiceDetails.templateId || 1}
    />
</div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-end gap-3 mt-6">

          <Link
            to="/my-invoice"
            className="border border-slate-300 text-slate-700 hover:bg-slate-100 px-5 py-3 rounded-lg font-medium transition"
          >
            Back
          </Link>

          <Link
            to={`/edit-invoice/${id}`}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-medium transition"
          >
            Edit Invoice
          </Link>

          <button
            onClick={handleDownload}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition"
          >
            Download PDF
          </button>

        </div>

      </div>

    </div>
  );
}

export default ViewInvoice;
