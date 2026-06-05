import React from 'react';


function Blog() {
  const linkBoxes = [
    {
      title: 'Unveiling the Edge: A Guide to ICV Certification in the UAE',
      subtitle: 'July 20, 2024',
      image: './src/Images/Bpic1.jpg',
    },
    {
      title: 'Unveiling the Mystery: A Guide to Financial Auditing',
      subtitle: 'July 10, 2024',
      image: './src/Images/Bpic2.jpg',
    },
    {
      title: 'Using Tax Breaks to Achieve Your Financial Goals',
      subtitle: 'July 10, 2024',
      image: './src/Images/Bpic3.jpg',
    },
    {
      title: 'Tax Planning for Fintech Startups in the UAE: A Guide to Growth and Compliance',
      subtitle: 'July 10, 2024',
      image: './src/Images/Bpic4.jpg',
    },
    {
      title: 'Walking the Tightrope: The Ethics of Aggressive Tax Planning vs. Responsible Tax Optimization',
      subtitle: 'May 21, 2024',
      image: './src/Images/Bpic5.jpg',
    },
    {
      title: 'Building Your Business Fortress: Choosing the Right Entity for Tax Advantages',
      subtitle: 'May 17, 2024',
      image: './src/Images/Bpic6.jpg',
    },
    {
      title: 'Navigating the Global Landscape: The Impact of Tax on Foreign Direct Investment (FDI)',
      subtitle: 'May 21, 2024',
      image: './src/Images/Bpic7.jpg',
    },
    {
      title: 'Ditch the Shoebox: How Cloud Accounting Streamlines Your Tax Process',
      subtitle: 'May 21, 2024',
      image: './src/Images/Bpic8.jpg',
    },
    {
      title: 'Setting Sail for Success: Tax Planning for Your International Expansion',
      subtitle: 'May 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Building for the Future: Structuring Your Business for Long-Term Tax Efficiency',
      subtitle: 'May 20, 2024',
      image: './src/Images/Bpic1.jpg',
    },
    {
      title: 'Tax Time Tumbles: Common Tax Compliance Mistakes and How to Avoid Them',
      subtitle: 'May 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Fort Knox for the Digital Age: Safeguarding Corporate Tax Data from Cyber Threats',
      subtitle: 'May 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Why Go It Alone? The Benefits of Working with a Corporate Tax Consultancy',
      subtitle: 'April 22, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Charting Your Course: Why Tax Planning is the Secret Weapon in Your Business Strategy',
      subtitle: 'April 22, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Weathering the Storm: Mitigating Tax Risks in a Volatile Market',
      subtitle: 'April 22, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Laying the Foundation for Growth: Building a Sustainable Tax Strategy for Your Corporation',
      subtitle: 'April 22, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Keeping Your Employees Paid and the Taxman Satisfied: Hassle out of Payroll Management',
      subtitle: 'March 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Closing the Chapter: Navigating Company Liquidation',
      subtitle: 'March 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Navigating the Waters with the Offshore Companies',
      subtitle: 'March 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Uncovering Risks and Opportunities of Due Diligence Audits',
      subtitle: 'March 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Watchful Eye: Unveiling the Importance of Statutory Audits',
      subtitle: 'March 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Silent Thief: Uncovering Fraud Investigation',
      subtitle: 'March 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Update on Tax Groups in UAE Corporate Tax Law',
      subtitle: 'February 29, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Impact of the UAE Corporate Tax Law on International Businesses',
      subtitle: 'February 24, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'All You Need to Know About Corporate Tax in the UAE',
      subtitle: 'February 17, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'A Comprehensive Guide to VAT Reregistration: Navigating Changes in the UAE Tax Landscape',
      subtitle: 'February 15, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Unveiling The Power of Forensic Audits in the UAE: Safeguarding Integrity and Trust',
      subtitle: 'February 15, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Business Tax Risk Management Services in UAE | Sailing Safely in Business Waters',
      subtitle: 'February 15, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Importance of Due Diligence Audits in UAE',
      subtitle: 'February 15, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Corporate Tax Landscape in the UAE: A Comprehensive Overview',
      subtitle: 'February 08, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Navigating Corporate Tax in the UAE: A 2024 Comprehensive Guide',
      subtitle: 'January 21, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Audit vs. Assurance: Deciphering the Distinctions in Financial Oversight',
      subtitle: 'January 20, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Unlock the Power of Efficient Payroll Management Services in UAE',
      subtitle: 'January 13, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Streamline Your Finances with Professional Bookkeeping Services',
      subtitle: 'January 13, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Essentials of UAE Corporate Tax Registration: A Must-Know Guide for Small Businesses',
      subtitle: 'January 13, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Importance of Trademark Registration to protect your brand and intellectual property',
      subtitle: 'January 13, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Corporate Tax Dynamics: A Comprehensive Guide to Understanding UAE’s Tax Landscape',
      subtitle: 'January 11, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Corporate Tax Landscape: Strategies for Success',
      subtitle: 'January 10, 2024',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Internal Audits in the UAE: A Step-by-Step Guide',
      subtitle: 'December 31, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Unique Tax Landscape: Free Zone vs. Mainland Companies in the UAE',
      subtitle: 'December 27, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Understanding ICV Certification in the UAE',
      subtitle: 'December 27, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Process of Opening a Business in the UAE',
      subtitle: 'December 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Improve your knowledge on Different types of Audits in the UAE Business landscape',
      subtitle: 'December 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Role of External Auditors in UAE',
      subtitle: 'December 08, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Role of Technology in Streamlining Tax Audits in the UAE',
      subtitle: 'December 17, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Tax Audit Preparation Tips',
      subtitle: 'December 12, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Audit Report for Corporate Tax in UAE: A Comprehensive Guide',
      subtitle: 'November 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Navigating the Tax Audit Process: A Comprehensive Guide',
      subtitle: 'November 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Navigating the Tax Auditing Landscape in the UAE',
      subtitle: 'November 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Mastering Accounting and Bookkeeping in the UAE: Essential Tips for Success',
      subtitle: 'November 15, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'A Guide to ICV Certification for UAE Businesses',
      subtitle: 'November 15, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Audit Requirements in UAE is Auditing in the UAE Mandatory for All Businesses?',
      subtitle: 'November 15, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Physical Security Internal Audit',
      subtitle: 'November 15, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'How to Write an Audit Report: A Comprehensive Guide',
      subtitle: 'November 14, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Career Growth in Auditing in UAE',
      subtitle: 'October 21, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'VAT Audit in the UAE: Navigating the Essentials',
      subtitle: 'October 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Unlocking Opportunities: The Significance of ICV Certification in the UAE',
      subtitle: 'October 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Understanding Tax Policies for Restaurant Businesses in the UAE',
      subtitle: 'October 12, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Advantages of Outsourcing Financial Accounting in the UAE',
      subtitle: 'October 22, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Advantages of Outsourcing Financial Accounting in the UAE',
      subtitle: 'October 22, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Essential Bookkeeping Practices for Small-Scale Businesses in the UAE',
      subtitle: 'October 19, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: '5 Essential Tips for Tax Return Filing in the UAE',
      subtitle: 'October 19, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Difference Between Forensic Audit And Financial Audit',
      subtitle: 'October 18, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Human Element in Auditing: Building Trust and Professional Relationships',
      subtitle: 'October 08, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Essential Tips to Start Your Business in the UAE',
      subtitle: 'September 13, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Benefits of Outsourcing Bookkeeping Services',
      subtitle: 'September 13, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Top Tax Technology Trends of 2023',
      subtitle: 'September 05, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Why Properly Managing Your Business Accounts is important in the UAE',
      subtitle: 'September 05, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Navigating the Tax Landscape: UAE Tax Compliance Made Easy',
      subtitle: 'August 23, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Understanding Cabinet Decision No. (75) of 2023: Administrative Penalties in Taxation',
      subtitle: 'August 23, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Why Financial Audits are Important in UAE?',
      subtitle: 'April 11, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'All that you should know about Accounting & Bookkeeping Policies in Dubai!',
      subtitle: 'April 12, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Why You Need to Hire a Professional Agency for ICV (A’INOC) Vendor Registration in Dubai?',
      subtitle: 'March 29, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'How SME’s Can Benefit from Outsourcing Accounting and Bookkeeping Services in UAE?',
      subtitle: 'March 29, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Here’s Why You Need to Be Audit Compliant in the UAE',
      subtitle: 'March 29, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Are you making these three common mistakes when filing VAT?',
      subtitle: 'March 19, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'What is VAT return filing in UAE',
      subtitle: 'March 17, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Introduction to UAE Corporate Tax For 2023',
      subtitle: 'February 23, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Federal Tax Authority Opens Pre-Registration for Corporate Tax Through the Online Tax Platform: Starting in January 2023',
      subtitle: 'February 19, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'CORPORATE TAX ASSESSMENT AND IMPLEMENTATION',
      subtitle: 'February 20, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'CORPORATE TAX REGISTRATION IN UAE',
      subtitle: 'February 19, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Corporate Tax Planning: A Short Guide For All Businesses',
      subtitle: 'January 18, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'ESR Economic Substance Regulation | The Impact On Business in UAE',
      subtitle: 'January 23, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Upcoming Era of Crypto Assets Regulation in UAE',
      subtitle: 'January 18, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'What Is the National ICV Certificate And How To Apply For An ICV Certificate In Abu Dhabi Or Dubai, UAE?',
      subtitle: 'January 08, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Why Does Your Restaurant Startup Need Audit Reports?',
      subtitle: 'January 08, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Major Difference Between an Accountant and a Financial Planner',
      subtitle: 'January 01, 2023',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'How Accounting System Analysis Can Lift Your Business Development in 2023?',
      subtitle: 'December 28, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'What Bookkeeping Services Do for IT Organisations?',
      subtitle: 'December 21, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'The Very Basics Of Bookkeeping For Small Entrepreneurs',
      subtitle: 'December 19, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'What Data Should be remembered for Your Assessment Invoice in UAE',
      subtitle: 'November 20, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Payroll Processing Best Practice For an Organization in Dubai, UAE',
      subtitle: 'November 22, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Importance of Bookkeeping For Freelancers in UAE - Inspire Tax Consultants',
      subtitle: 'November 22, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Warnings that demonstrate that you really want an Accountant for Your Business',
      subtitle: 'November 14, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'What are the various sorts of accounting practices in the UAE?',
      subtitle: 'October 31, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Impact of VAT on the Education in the UAE',
      subtitle: 'October 25, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Why Your Organization Should Not Skip The Annual External Audit?',
      subtitle: 'November 14, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'How is VAT carried out on Electronics Sales in the UAE?',
      subtitle: 'November 14, 2022',
      image: './src/Images/Bpic9.jpg',
    },
    {
      title: 'Difference Between Financial Audit And Forensic Audit',
      subtitle: 'November 14, 2022',
      image: './src/Images/Bpic9.jpg',
    },
  ];

  return (
    <div className="flex justify-center">  {/* Flex container to center the grid */}
    <div className="w-[76%] grid grid-cols-1 justify-items-center sm:grid-cols-2 mt-[130px] md:grid-cols-3 lg:grid-cols-3 gap-4 p-4">
      {linkBoxes.map((box, index) => (
        <div key={index} className="border w-[270px] h-[320px] rounded shadow-lg overflow-hidden">
          <img
            src={box.image}
            alt={box.title}
            className="w-[270px] h-[200px] object-cover" // Set the width and height to fit the container
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold">{box.title}</h3>
            <p className="text-gray-500">{box.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
  


  );
}

export default Blog;