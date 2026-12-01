import React, { useState } from 'react'
import { FaArrowRightFromBracket, FaFileInvoice } from 'react-icons/fa6'
import {Link} from 'react-router-dom'

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
    <nav className='bg-white text-black w-full shadow-sm sticky top-0 z-52 px-6 py-4 flex items-center justify-between '>
      {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-blue-600 rounded-xl flex items-center justify-center">
            <FaFileInvoice className="text-white text-3xl" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Quick<span className="text-violet-600">Invoice</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}

        <div className="hidden md:flex items-center gap-8 font-semibold">

          <Link to="/" className="text-slate-600 hover:text-violet-600 transition">
            Home
          </Link>

          <Link to="/my-invoice"
            className="text-slate-600 hover:text-violet-600 transition">
            My Invoices
          </Link>

          <Link to="/templates"
            className="text-slate-600 hover:text-violet-600 transition">
            Templates
          </Link>

          <Link to="/downloads"
            className="text-slate-600 hover:text-violet-600 transition">
            Downloads
          </Link>

        </div>

          {/* Create Invoice Button */}

        <Link
          to="/create-invoice"
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:shadow-lg hover:-translate-y-0.5 transition"
        >
          Create Invoice
          <FaArrowRightFromBracket />
        </Link>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-slate-800"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`}></i>
        </button>
    </nav>

 {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-5 pt-2 border-t border-slate-100 flex flex-col gap-5">

          <Link onClick={() => setMenuOpen(false)} to="/">
            Home
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/my-invoice">
            My Invoices
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/templates">
            Templates
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/downloads">
            Downloads
          </Link>

          <Link
            onClick={() => setMenuOpen(false)}
            to="/create-invoice"
            className="bg-violet-600 text-white text-center py-3 rounded-xl font-semibold"
          >
            Create Invoice
          </Link>

        </div>)}
</>
  )
  
}

export default Header
