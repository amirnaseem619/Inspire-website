import React from 'react';
import sec1 from '../Images/sec1.webp';
import sec2 from '../Images/sec2.webp';
import sec3 from '../Images/sec3.webp';
import sec4 from '../Images/sec4.webp';

function SecondPart() {
  return (
    <div className="bg-gray-100 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4 leading-relaxed">
          Save Time and Reduce Stress with Timely, Responsive Service from Inspire Tax Consultancy in UAE
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <img src={sec1} alt="Check Mark" className="w-[150px] h-[150px]" />
            <h3 className="text-xl font-bold mt-4">Expertise in UAE TAX Laws</h3>
          </div>
          <div className="flex flex-col items-center">
            <img src={sec2} alt="Headset" className="w-[150px] h-[150px]" />
            <h3 className="text-xl font-bold mt-4">Manage Financial Risks</h3>
          </div>
          <div className="flex flex-col items-center">
            <img src={sec3} alt="Checklist" className="w-[150px] h-[150px]" />
            <h3 className="text-xl font-bold mt-4">Customized Accounting & Tax Solutions</h3>
          </div>
          <div className="flex flex-col items-center">
            <img src={sec4} alt="Phone Ringing" className="w-[150px] h-[150px]" />
            <h3 className="text-xl font-bold mt-4">Timely and Responsive Service</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecondPart;