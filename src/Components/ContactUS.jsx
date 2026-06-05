import React from 'react';

const ContactUs = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-8 bg-gray-100">
      <div className="md:w-1/3 p-4">
        <h2 className="mb-4">Contact Us</h2>
        <p>Peshawar Pakistan<br/> Phone No: +923423934320</p>
    
        </div>
      <div className="md:w-1/3 p-4"> 
        <p className="mb-2">+923339227939 <br/> developed by<br/>INU Developers</p>
        </div>
     
      <div className="md:w-1/3 p-4">
        <h2 className="mb-4">Follow Us Online</h2>
        <p className="text-gray-700">We are officially recognized TAX agent as well as TAX agency along with catering all the accounting requirements within an organization. As we're here to help you to achieve your objectives.</p>
      </div>
    </div>
  );
};

export default ContactUs;
