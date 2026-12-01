import React from 'react'
import { Link } from "react-router-dom";
import {
  FaFileInvoice,
  FaDownload,
  FaPalette,
  FaBolt,
  FaCheckCircle,
  FaArrowRight
} from "react-icons/fa";

function Home() {
  return (
    <div>

      {/* 1. Hero Section */}
      <section className="min-h-[600px] flex items-center bg-[url(./assets/landing.png)] bg-cover bg-center ">

        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 items-center gap-10 ">

          {/* Hero Content */}
          <div>
            <span className="inline-block bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Smart & Easy Invoice Generator
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 ">
              Invoices Made Simple.
              <span className="text-violet-600"> Business Made Smarter.</span>
            </h1>

            <p className="text-slate-600 mt-6 text-lg leading-8">
              Create professional invoices effortlessly.
              Choose beautiful templates, customise your
              details and download your invoices instantly.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">

              <Link
                to="/create-invoice"
                className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:shadow-lg transition"
              >
                Create Invoice
                <FaArrowRight />
              </Link>

              <Link
                to="/templates"
                className="bg-black px-7 py-3.5 rounded-xl border border-violet-200 text-violet-700 font-semibold hover:bg-violet-50 transition"
              >
                Explore Templates
              </Link>

            </div>

            <div className="flex flex-wrap gap-5 mt-8 text-sm text-slate-600">

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-violet-600" />
                Easy to use
              </span>

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-violet-600" />
                PDF Download
              </span>

              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-violet-600" />
                Free to use
              </span>

            </div>
          </div>
        </div>
      </section>


      {/* 2. Features Section */}
      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-violet-600 font-semibold mb-3">
              OUR FEATURES
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Everything You Need for Invoicing
            </h2>

            <p className="text-slate-500 mt-4">
              Simple tools to make your invoicing experience easier.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
{/* features using array of object */}
            {[
              {
                icon: <FaBolt />,
                title: "Quick Creation",
                desc: "Create professional invoices in just a few steps."
              },
              {
                icon: <FaPalette />,
                title: "Beautiful Templates",
                desc: "Choose from multiple modern invoice designs."
              },
              {
                icon: <FaDownload />,
                title: "PDF Download",
                desc: "Download and print your invoices instantly."
              },
              {
                icon: <FaFileInvoice />,
                title: "Easy Management",
                desc: "Keep your generated invoices organised."
              }
            ].map((item, index) => (

              <div
                key={index}
                className="p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
              >

                <div className="w-14 h-14 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center text-2xl mb-5">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-500 leading-7 text-sm">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>


      {/* 3. How It Works */}
      <section className="py-20 px-6 bg-slate-50">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">

            <p className="text-violet-600 font-semibold mb-3">
              HOW IT WORKS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Create Invoices in 3 Easy Steps
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                number: "01",
                title: "Choose a Template",
                desc: "Select your favourite design and customise it."
                
              },
              {
                number: "02",
                title: "Enter Your Details",
                desc: "Add your business, customer and invoice information."
              },
              {
                number: "03",
                title: "Download Invoice",
                desc: "Preview your invoice and download it as a PDF."
              }
            ].map((step, index) => (

              <div key={index} className="text-center p-8 bg-white rounded-2xl shadow-sm">

                <div className="text-4xl font-bold text-violet-600 mb-5">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-slate-500 leading-7">
                  {step.desc}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>


      {/* 4. Templates Section */}
      <section className="py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <p className="text-violet-600 font-semibold mb-3">
              OUR TEMPLATES
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Find Your Perfect Invoice Design
            </h2>

            <p className="text-slate-500 mt-4">
              Professional designs for every business need.
            </p>

          </div>

          {/* Template previews will be added here */}

          <div className="text-center mt-10">
            <Link
              to="/templates"
              className="inline-flex items-center gap-2 bg-violet-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-violet-700 transition"
            >
              View All Templates
              <FaArrowRight />
            </Link>
          </div>

        </div>
      </section>


      {/* 5. Call To Action */}
      <section className="px-6 py-16">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-violet-700 to-blue-600 rounded-3xl px-8 py-16 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Create Your First Invoice?
          </h2>

          <p className="text-violet-100 mt-5 max-w-2xl mx-auto leading-7">
            Make your billing process simple, professional
            and effortless with QuickInvoice.
          </p>

          <Link
            to="/create-invoice"
            className="inline-flex items-center gap-2 mt-8 bg-white text-violet-700 px-8 py-4 rounded-xl font-bold hover:bg-violet-50 transition"
          >
            Get Started
            <FaArrowRight />
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Home
