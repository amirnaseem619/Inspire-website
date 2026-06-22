import React from "react";
import Contact from "../Components/ContactUS.jsx";
import ConsultationForm from "../Components/ConsultationForm";
import MOU_1 from "../Images/MOU_1_urkgo8.webp";
import Licence from "../Images/license_beaxfv.webp";
import AK from "../Images/Ak14.jpg";
import MyPic from "../Images/My-Pic.jpg";
import Person3 from "../Images/Person3.jpeg";
const About = () => {
  return (
    <div className="relative mt-[130px]">
      <h1 className="bg-blue-950 w-[76%] text-3xl font-semibold rounded h-16 flex items-center justify-center text-white mx-auto">
        About Inspire MS Tax Consultancy - UAE
      </h1>
      {/* Flex container to align content and form in one row */}
      <div className="flex flex-col md:flex-row w-[76%] mx-auto mt-10">
        {/* Founder's Message Section */}
        <div className="md:w-1/2 p-4">
          <h2 className="font-semibold rounded bg-green-500 text-2xl text-white px-5 py-4">
            Founders Message
          </h2>
          <p className="text-justify mt-4">
            Welcome to Inspire Tax Consultancy! We specialize in providing
            top-notch tax consultancy and accounting services to businesses of
            all sizes in the UAE. Our personalized solutions and in-depth
            knowledge of local tax laws help businesses stay compliant and
            minimize their tax liabilities. Our commitment to our clients
            success has earned us a reputation as one of the leading firms in
            the industry. Let us help your business achieve financial success.
            Choose Inspire Tax Consultancy today.
          </p>
          <div className="flex justify-end font-bold mt-4">
            <h3>
              Eng Muhammad Saqib
              <br /> Founder/Managing Director
            </h3>
          </div>
        </div>

        {/* Consultation Form Section */}
        <div className="md:w-1/2 p-4">
          <ConsultationForm />
        </div>
      </div>

      <div className="flex flex-col md:flex-row w-[76%] mx-auto mt-10">
        {/* Founder's Message Section */}
        <div className="md:w-1/2 p-4">
          <h2 className="font-semibold rounded bg-green-500 text-2xl text-white px-5 py-4">
            About Inspire MS Tax Consultancy
          </h2>
          <p className="text-justify mt-4">
            We are a reputed FTA approved tax agency (TAN#30001622) based in Abu
            Dhabi, United Arab Emirates. INSPIRE is promoted by highly
            qualified, experienced and well-known for VAT, Audit, Accounting And
            Finance Management professionals.
            <br /> <br />
            Inspire Tax Consultancy established just a year ago initially aiming
            to fulfill the VAT requirements but we soon started providing
            accounting services because of high volume of queries. in the mean
            time we were recognized by federal tax authority initially tax
            agency.
          </p>

          <h2 className="font-semibold rounded bg-green-500 text-2xl text-white mt-8 px-5 py-4">
            Our Vision
          </h2>
          <p className="text-justify mt-4">
            To be the leading tax consultancy firm in the UAE, known for
            providing exceptional services and delivering outstanding results
            for our clients.
          </p>

          <h2 className="font-semibold rounded bg-green-500 text-2xl text-white mt-8 px-5 py-4">
            Our Mission
          </h2>
          <p className="text-justify mt-4">
            We provide expert tax guidance and support to businesses and
            individuals in the UAE. Our solutions are tailored to meet client
            needs with timely and accurate advice. We maintain high ethical
            standards and build lasting relationships based on trust and
            integrity.
          </p>

          <h2 className="font-semibold rounded bg-green-500 text-2xl text-white mt-8 px-5 py-4">
            License & Certification
          </h2>
          <img src={Licence} className="mt-4" />
          <p className="text-justify mt-4">
            We provide expert tax guidance and support to businesses and
            individuals in the UAE. Our solutions are tailored to meet client
            needs with timely and accurate advice. We maintain high ethical
            standards and build lasting relationships based on trust and
            integrity.
          </p>
        </div>

        <div className="md:w-1/2 p-4">
          <h2 className="font-semibold rounded w-11/12 mx-auto bg-green-500 text-2xl text-white px-5 py-4">
            MOUs
          </h2>
          <img
            src={MOU_1}
            className="w-11/12 mx-auto rounded h-auto mt-4 text-justify"
            alt="MOU Image"
          />

          <p className="text-justify w-11/12 mx-auto mt-4">
            Inspire MS Tax Consultancy (Abu Dhabi) & Capital PLus Auditing Of
            AcThe MOU (Memorandum of understanding) has been signed between
            Inspire MS Tax Consultancy (Abu Dhabi) and Capital PLus Auditing of
            Accounts on January 18, 2022 at Dubai (UAE) to promote mutual
            cooperation as per mandate between both parties.
          </p>
        </div>
      </div>
      <div className="container   px-4 py-8">
        <h1 className="bg-blue-950 w-[76%] text-3xl font-semibold rounded h-16 flex items-center justify-center text-white mx-auto">
          People Behind Inspire
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="bg-white ml-[120px] text-center rounded-lg shadow-md p-6">
            <img
              src={MyPic}
              alt="Asadullah Khan"
              className="w-[230px] h-[260px] rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Muhammad Saqib</h3>
            <p className="text-gray-700 mb-2">Software Engineer</p>
            <p className="text-gray-500">BSE. (PK)</p>
          </div>
          <div className="bg- ml-8 text-center mx-4 rounded-lg shadow-md p-6">
            <img
              src={AK}
              alt="Omar Tariq"
              className="w-[230px] h-[260px] ml-7 rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Asadullah Khan</h3>
            <p className="text-gray-700 mb-2">Software Engineer</p>
            <p className="text-gray-500">BSE. (PK)</p>
          </div>
          <div className="bg-white mr-[120px] rounded-lg shadow-md p-6 flex flex-col items-center">
            <img
              src={Person3}
              alt="Naveed Ahmed"
              className="w-[230px] h-[260px] rounded-lg mb-4"
            />
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Amir Naseem Anwar</h3>
              <p className="text-gray-700 mb-2">Software Engineer</p>
              <p className="text-gray-500">BSE. (PK)</p>
            </div>
          </div>
        </div>
      </div>
      <Contact className="w-full" />
    </div>
  );
};

export default About;
