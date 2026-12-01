import React from 'react'
import { Link } from "react-router-dom";
import {
  FaFileInvoice,
  FaInstagram,
  FaFacebook,
  FaLinkedin
} from "react-icons/fa";

function Footer() {
  return (
    <>
       <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Section */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-5">

              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center">
                <FaFileInvoice className="text-white text-xl" />
              </div>

              <h2 className="text-2xl font-bold">
                Quick<span className="text-violet-400">Invoice</span>
              </h2>

            </Link>

            <p className="text-slate-400 text-sm leading-7 max-w-xs">
              Simplify your invoicing. Create professional
              invoices in just a few minutes.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4 mt-6">

              <a href="#" aria-label="Instagram"
                className="text-slate-400 hover:text-violet-400 transition">
                <FaInstagram size={20} />
              </a>

              <a href="#" aria-label="Facebook"
                className="text-slate-400 hover:text-violet-400 transition">
                <FaFacebook size={20} />
              </a>

              <a href="#" aria-label="LinkedIn"
                className="text-slate-400 hover:text-violet-400 transition">
                <FaLinkedin size={20} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm text-slate-400">

              <Link to="/" className="hover:text-violet-400 transition">
                Home
              </Link>

              <Link to="/features" className="hover:text-violet-400 transition">
                Features
              </Link>

              <Link to="/templates" className="hover:text-violet-400 transition">
                Templates
              </Link>

              <Link to="/about" className="hover:text-violet-400 transition">
                About Us
              </Link>

            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Resources
            </h3>

            <div className="flex flex-col gap-3 text-sm text-slate-400">

              <Link to="/create-invoice" className="hover:text-violet-400 transition">
                Create Invoice
              </Link>

              <Link to="/invoice-guide" className="hover:text-violet-400 transition">
                Invoice Guide
              </Link>

              <Link to="/help" className="hover:text-violet-400 transition">
                Help Center
              </Link>

            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-5">
              Legal
            </h3>

            <div className="flex flex-col gap-3 text-sm text-slate-400">

              <Link to="/privacy" className="hover:text-violet-400 transition">
                Privacy Policy
              </Link>

              <Link to="/terms" className="hover:text-violet-400 transition">
                Terms of Use
              </Link>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500">
            © 2026 QuickInvoice. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Made with <span className="text-red-400">♥</span> for smarter invoicing.
          </p>

        </div>

      </div>

    </footer>
    </>
  )
}

export default Footer
