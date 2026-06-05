import React, { useState } from 'react'; // Ensure the path matches where your Navbar component is stored

import { BrowserRouter as Router } from 'react-router-dom';
import bg1 from '../Images/bg1.webp';
import bg2 from '../Images/bg2.webp';
import bg3 from '../Images/bg3.webp';
import Navbar from './Navbar';

const images = [
  {
    src: bg1,
    boldText: 'Affordable Audit Firm In UAE',
    normalText: 'Trust inspire Tax Consultancy for Your Financial Needs',
    buttonLabel: 'Schedule a Free Consultation',
    buttonLink: '#slide1'
  },
  {
    src: bg2,
    boldText: 'Get Expert Guidance and <br /> Support for Your Business Finances',
    normalText: 'Trust us to handle your tax-related needs with expertise, efficiency, and affordability',
    buttonLabel: 'Schedule a Free Consultation',
    buttonLink: '#slide2'
  },
  {
    src: bg3,
    boldText: 'Efficient and Affordable <br /> Tax Consultancy Services in UAE',
    normalText: 'Our team is here to guide you every step of the way',
    buttonLabel: 'Schedule a Free Consultation ',
    buttonLink: '#slide3'
  }
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const goToPrevious = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col items-center bg-gray-900">
     {/* Using Navbar at the top */}

      {/* Image Slider */}
      <div
        className="w-full h-full bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${images[currentIndex].src})` }}
      >
        {/* Overlay with Text and Button */}
        <div className="absolute inset-0 ml-[90px] flex flex-col justify-center items-start text-white p-8 text-left">
          <h2
            className="text-3xl md:text-4xl lg:text-4xl font-bold mb-2"
            dangerouslySetInnerHTML={{ __html: images[currentIndex].boldText }}
          ></h2>
          <p className="text-lg md:text-xl lg:text-[14px] mb-4">
            {images[currentIndex].normalText}
          </p>
          <a
            href={images[currentIndex].buttonLink}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded"
          >
            {images[currentIndex].buttonLabel}
          </a>
        </div>
      </div>

      {/* Left Arrow */}
      <button
        className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white text-2xl p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75"
        onClick={goToPrevious}
      >
        ‹
      </button>

      {/* Right Arrow */}
      <button
        className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white text-2xl p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75"
        onClick={goToNext}
      >
        ›
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-4 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full ${currentIndex === index ? 'bg-white' : 'bg-gray-500'}`}
            onClick={() => goToSlide(index)}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
