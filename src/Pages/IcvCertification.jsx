import React from "react";
import Contact from "../Components/ContactUS.jsx";
import ConsultationForm from "../Components/ConsultationForm";

const IcvCertification = () => {
  return (
    <>
      <div className="relative mt-[130px]">
        <h1 className="bg-blue-950 w-[76%] text-3xl font-semibold rounded h-16 flex items-center justify-center text-white mx-auto">
          ICV Certification
        </h1>
        {/* Flex container to align content and form in one row */}
        <div className="flex flex-col md:flex-row w-[76%] mx-auto mt-10 gap-6">
          {/* Founder's Message Section */}
          <div className="md:w-1/2 p-4">
            <h2 className="font-semibold rounded text-xl text-blue-950 py-4">
              Concerned about the potential financial penalties for
              non-compliance with ICV certification requirements in the UAE?
            </h2>
            <p className="text-justify">
              Businesses in the UAE are required to obtain an ICV (In-Country
              Value) certification to participate in government tenders and
              contracts. The ICV certification is a measure of the local
              value-added by a business and it is calculated based on the amount
              of money the business spends on local goods and services, local
              employment and local investment.
            </p>
            <h2 className="font-semibold rounded text-xl text-blue-950 py-4">
              Benefits of having ICV Certification for your Business in UAE,
            </h2>
            <h3 className="font-bold mt-2">1. Access to Government Contracts: </h3>
            ICV certification is mandatory for businesses to participate in
            government tenders and contracts. By obtaining the certification,
            businesses can access a significant market opportunity, as the UAE
            government is one of the largest buyers of goods and services in the
            country.
            <h3 className="font-bold mt-2">2. Competitive Advantage:</h3>
            <p className="text-justify">
              Having an ICV certification can give businesses a competitive
              advantage over non-certified companies. It demonstrates that the
              business has a strong commitment to the local economy, which can
              be a critical factor in winning tenders and contracts.
            </p>
            <h3 className="font-bold mt-2">3. Compliance with Local Regulations:</h3>
            <p className="text-justify">
              The UAE government has made ICV certification mandatory for
              businesses that want to participate in government tenders and
              contracts. By obtaining the certification, businesses can ensure
              that they are in compliance with local regulations.
            </p>
            <h3 className="font-bold mt-2">4. Positive Impact on the Local Economy:</h3>
            <p className="text-justify">
               The ICV certification
              promotes the use of local goods and services, local employment,
              and local investment, which can have a positive impact on the
              local economy. By obtaining the certification, businesses can
              contribute to the economic development of the UAE.
            </p>
          </div>

          {/* Consultation Form Section */}
          <div className="md:w-1/2 p-4">
            <ConsultationForm />
          </div>
        </div>

        <Contact className="w-full mt-10" />
      </div>
    </>
  );
};

export default IcvCertification;
