import React from 'react';
import { Link } from 'react-router-dom';

const FouthPart = () => {
  return (
    <>
     <h1 className="text-center text-3xl font-semibold leading-normal mt-6 mb-6">
        Services Offered by <br />
        Inspire MS Tax Consultancy
      </h1>
      <div className="flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-blue-950 text-white rounded p-3 mx-auto w-[450px]">
          <Link to="/icv-certificate" className="block text-sm">
            <h2 className="text-base font-medium">ICV Certificate</h2>
            <p className="text-xs">
              Our experts provide top-notch ICV certification services to
              businesses of all sizes, ensuring that they meet all the necessary
              requirements without any headaches or hassles.
            </p>
          </Link>
        </div>

        <div className="bg-green-500 text-white rounded p-3 mx-auto w-[450px]">
          <Link to="/financial-audit" className="block text-sm">
            <h2 className="text-base font-medium">Financial Audit</h2>
            <p className="text-xs">
              Our team delivers high-quality and comprehensive assessments tailored to
              your business needs. Get expert guidance and accurate results to help you stay
              on top of your finances.
            </p>
          </Link>
        </div>

        <div className="bg-blue-950 text-white rounded p-3 mx-auto w-[450px]">
          <Link to="/internal-audit" className="block text-sm">
            <h2 className="text-base font-medium">Internal Audit</h2>
            <p className="text-xs">
              We take a tailored approach to each audit, working closely with you to understand 
              your unique needs and provide personalized recommendations that help you achieve your goals.
            </p>
          </Link>
        </div>

        <div className="bg-green-500 text-white rounded p-3 mx-auto w-[450px]">
          <Link to="/vat-registration" className="block text-sm">
            <h2 className="text-base font-medium">VAT Registration</h2>
            <p className="text-xs">
              Choose us as your trusted partner for VAT registration in the UAE and experience the 
              peace of mind that comes with working with a dedicated and experienced team of professionals.
            </p>
          </Link>
        </div>

        <div className="bg-blue-950 text-white rounded p-3 mx-auto w-[450px]">
          <Link to="/bookkeeping" className="block text-sm">
            <h2 className="text-base font-medium">BookKeeping</h2>
            <p className="text-xs">
              We understand the importance of maintaining financial transparency, which is why we 
              take a personalized approach to each bookkeeping project, understand your unique needs
              and provide tailored solutions.
            </p>
          </Link>
        </div>

        <div className="bg-green-500 text-white rounded p-3 mx-auto w-[450px]">
          <Link to="/accounting-outsourcing" className="block text-sm">
            <h2 className="text-base font-medium">Accounting Outsourcing</h2>
            <p className="text-xs">
              Our team of experts is dedicated to managing your financial accounts with precision and 
              professionalism. Trust us to handle your accounting needs while you focus on growing your 
              business.
            </p>
          </Link>
        </div>
      </div>
    </div>
    </>
  );
};

export default FouthPart;
