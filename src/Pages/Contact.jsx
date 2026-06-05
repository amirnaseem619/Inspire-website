// src/components/ContactUs.jsx
import React from 'react';
import ConsultationForm from '../Components/ConsultationForm';
import ContactUs from '../Components/ContactUS';

const Contact = () => {
  return (
    <div className='mt-[130px]'>
    <div className="flex flex-col lg:flex-row items-start justify-center min-h-screen bg-white p-8 space-y-8 lg:space-y-0 lg:space-x-8">
      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-lg">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-700 mb-8">
          Send us a message or call us for more information
        </p>
        <h2 className="text-2xl font-semibold mb-4">Inspire Tax & Accounting Services L.L.C</h2>
        <div className="space-y-4 text-gray-600">
          <div>
            <h3 className="font-medium">Abu Dhabi Office:</h3>
            <p>Plot# 82, Mussafah 10</p>
            <p>UAE Landline: +971 2 5551949</p>
          </div>
          <div>
            <h3 className="font-medium">Dubai Office:</h3>
            <p>Office # 605, Park Lane Tower, Business Bay</p>
            <p>UAE Landline: +971 4 2322214</p>
          </div>
          <div>
            <p>Phone: +(971) 543353947 / +(971) 504884714</p>
          </div>
          <div>
            <p>Email: <a href="mailto:info@inspiretaxconsultancy.com" className="text-blue-500">info@inspiretaxconsultancy.com</a></p>
            <p>Email: <a href="mailto:taxagent@inspiretaxconsultancy.com" className="text-blue-500">taxagent@inspiretaxconsultancy.com</a></p>
          </div>
        </div>
      </div>

      {/* Consultation Form */}
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-lg">
        <ConsultationForm />
      </div>

      {/* Google Map */}
      
    </div>
    <div className="w-full bg-white rounded-lg shadow-md mt-8">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14570.827230308758!2d54.388423924348485!3d24.44132120347218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e5d6a7e87a8cf%3A0x7b2f7a4ecdd9a3c8!2sInspire%20Tax%20%26%20Accounting%20Services%20L.L.C!5e0!3m2!1sen!2sua!4v1634680738656!5m2!1sen!2sua"
          width="100%"
          height="400"
          frameBorder="0"
          style={{ border: 0 }}
          allowFullScreen
          aria-hidden="false"
          tabIndex="0"
          title="Google Map"
        ></iframe>
      </div>
      <ContactUs className="mt-16"/>
    </div>
  );
};

export default Contact;
