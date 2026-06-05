import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import logo from '../Images/logo.png';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef(null); // Ref to detect clicks outside the dropdown

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Function to close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [servicesRef]);

  const closeServices = () => {
    setIsServicesOpen(false);
  };

  return (
    <>
    <nav
  className={`fixed transition-all shadow-md duration-100 z-50 ${
    isScrolled
      ? 'top-0 w-full bg-white shadow-md py-1'
      : 'top-0 left-1/2 transform -translate-x-1/2 h-[70px] w-[80%] mt-12 mx-auto bg-slate-50 rounded  pt-2'
  } flex justify-center`}
>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            <div className="flex items-center">
              <img src={logo} alt="Logo" className="h-6" />
            </div>
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="text-gray-900 hover:text-blue-700 font-semibold text-sm">HOME</Link>
              <Link to="/About" className="text-gray-900 hover:text-blue-700 font-semibold text-sm">ABOUT</Link>
              <div className="relative">
                <button
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="text-gray-900 hover:text-blue-700 font-semibold flex items-center text-sm"
                >
                  SERVICES <FaChevronDown className="ml-1" />
                </button>
              </div>
              <Link to="/Blog" className="text-gray-900 hover:text-blue-700 font-semibold text-sm">BLOG</Link>
              <Link to="/Contact" className="text-gray-900 hover:text-blue-700 font-semibold text-sm">CONTACT</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-page overlay for SERVICES */}
      {isServicesOpen && (
        <div 
          ref={servicesRef} // Ref for detecting outside clicks
          className="fixed w-[75%] z-10 bg-white flex flex-col ml-10 right-0 mt-16 p-8 overflow-auto"
        >
          <button
            onClick={closeServices}
            className="self-end text-black text-2xl mb-4"
          >
            ×
          </button>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h3 className="font-bold mb-2">Audit & Assurance</h3>
              <Link to="/InternalAudit" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Internal Audit</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">External Audit</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Forensic Audit</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Statutory Audit</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Fraud Investigation</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Due Diligence Audit</Link>
            </div>
            <div>
              <h3 className="font-bold mb-2">Business Consultation</h3>
              <Link to="/IcvCertification" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">ICV Certification</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Business Setup</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Mainland Company</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Free Zone Company</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Offshore Company</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Business Valuation</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Company Liquidation</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Trademark Registration</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Business Advisory</Link>
            </div>
            <div>
              <h3 className="font-bold mb-2">Tax Agency</h3>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">VAT Consultancy</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">VAT Registration</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">VAT Deregistration</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">VAT Accounting</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">VAT Returns Filing</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Corporate Tax Assessment</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Corporate Tax Implementation</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Corporate Tax Consultancy</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Software and IT Consultancy</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Excise Tax Advisory and Registration</Link>
            </div>
            <div>
              <h3 className="font-bold mb-2 leading-none">Accounting & Bookkeeping</h3>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Bookkeeping</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Accounting Outsourcing</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Cashflow Forecasting</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Payroll Management</Link>
              <Link to="#" onClick={closeServices} className="block text-xs leading-normal text-gray-700 hover:bg-gray-100 hover:text-blue-700 px-2 py-1 rounded">Risk Management</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
