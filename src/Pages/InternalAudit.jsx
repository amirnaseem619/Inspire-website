import React from "react";
import Contact from "../Components/ContactUS.jsx";
import ConsultationForm from "../Components/ConsultationForm";

const InternalAudit = () => {
  return (
    <>
      <div className="relative mt-[130px]">
        <h1 className="bg-blue-950 w-[76%] text-3xl font-semibold rounded h-16 flex items-center justify-center text-white mx-auto">
          Internal Audit
        </h1>
        {/* Flex container to align content and form in one row */}
        <div className="flex flex-col md:flex-row w-[76%] mx-auto mt-10 gap-6">
          {/* Founder's Message Section */}
          <div className="md:w-1/2 p-4">
            <h2 className="font-semibold rounded text-xl text-blue-950 py-4">
              Why Internal Auditing is important for businesses in UAE?
            </h2>
            <h3 className="font-bold">1. What is Internal Audit?</h3>
            <p className="text-justify">
              Internal auditing is a crucial process that helps businesses in
              Dubai to ensure that their internal control systems are effective
              and efficient. It is a proactive approach to managing risks and
              evaluating the effectiveness of business processes, procedures, and
              policies.
            </p>

            <h2 className="font-semibold rounded text-xl text-blue-950 py-4">
              Here are some of the reasons why businesses in Dubai need internal
              auditing services:
            </h2>
            <h3 className="font-bold">2. Compliance with Regulations:</h3>
            <p className="text-justify">
              Internal auditing ensures compliance with regulations and industry
              standards. In Dubai, businesses are required to comply with various
              regulations, including the UAE Commercial Companies Law and the UAE
              Labor Law. An internal audit can help businesses ensure that they
              are complying with these regulations and avoid legal and financial
              penalties.
            </p>

            <h3 className="font-bold">3. Risk Management:</h3>
            <p className="text-justify">
              Internal auditing helps businesses identify and manage risks
              effectively. It involves assessing the risks that the business is
              exposed to and developing control measures to minimize those risks.
              This can help businesses avoid potential financial losses,
              reputational damage, and other negative impacts.
            </p>

            <h3 className="font-bold">4. Improved Operational Efficiency:</h3>
            <p className="text-justify">
              Internal auditing can help businesses improve their operational
              efficiency by identifying areas for improvement in their processes,
              procedures, and systems. By streamlining and optimizing their
              operations, businesses can reduce costs, improve productivity, and
              enhance customer satisfaction.
            </p>

            <h3 className="font-bold">5. Fraud Detection and Prevention:</h3>
            <p className="text-justify">
              Internal auditing can help businesses detect and prevent fraud by
              evaluating the effectiveness of internal control systems and
              identifying potential weaknesses that could be exploited by
              fraudsters. This can save businesses from potential financial losses
              and reputational damage.
            </p>

            <h3 className="font-bold">6. Improved Financial Reporting:</h3>
            <p className="text-justify">
              Internal auditing ensures the accuracy and reliability of financial
              reporting. By verifying the accuracy of financial statements and
              identifying errors and discrepancies, businesses can ensure that
              their financial reporting is transparent and compliant with
              accounting standards.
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

export default InternalAudit;
