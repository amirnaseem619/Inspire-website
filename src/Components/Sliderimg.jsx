import { useState } from 'react';
import Review from './Review.jsx';
import Card1 from '../Images/Card1.webp';
import Card2 from '../Images/Card2.webp';
import Card3 from '../Images/Card3.webp';
import Card4 from '../Images/Card4.webp';
import Card5 from '../Images/Card5.webp';
import Card6 from '../Images/Card6.webp';
import Card7 from '../Images/Card7.webp';
import Card8 from '../Images/Card8.webp';

function Slider() {
  const [activeIndex, setActiveIndex] = useState(0);

  const clients = [
    { logo: Card1, alt: 'Gromaxx' },
    { logo: Card2, alt: 'Univest Business Machines' },
    { logo: Card3, alt: 'Ramada' },
    { logo: Card4, alt: 'MOC' },
    { logo: Card5, alt: 'DRT' },
    { logo: Card6, alt: 'Telepixel' },
    { logo: Card7, alt: 'Another Client' },
    { logo: Card8, alt: 'Yet Another Client' },
  ];

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  const goToNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % clients.length);
  };

  const goToPrevious = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + clients.length) % clients.length);
  };

  return (
    <div className="relative container mx-auto mt-10 px-4">
      <h2 className="text-3xl text-center leading-normal mt-8 mb-8">Our Clients</h2>
      <div className="relative flex items-center justify-center">
        <button
          className="absolute left-0 p-2 bg-gray-300 text-white rounded-full hover:bg-gray-400 z-10 hidden sm:block"
          onClick={goToPrevious}
        >
          &lt;
        </button>
        <div className="flex overflow-hidden w-full sm:px-10">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${activeIndex * 200}px)` }}
          >
            {clients.map((client, index) => (
              <div
                key={index}
                className={`relative w-40 h-40 sm:w-52 sm:h-52 rounded-md overflow-hidden cursor-pointer mx-2 ${
                  activeIndex === index ? 'border-2 border-blue-500' : ''
                }`}
                onClick={() => handleClick(index)}
              >
                <img
                  src={client.logo}
                  alt={client.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <button
          className="absolute right-0 p-2 bg-gray-300 text-white rounded-full hover:bg-gray-400 z-10 hidden sm:block"
          onClick={goToNext}
        >
          &gt;
        </button>
      </div>
      <div className="flex justify-center mt-4 space-x-1">
        {clients.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gray-300 cursor-pointer ${
              activeIndex === index ? 'bg-blue-500' : ''
            }`}
            onClick={() => handleClick(index)}
          ></div>
        ))}
      </div>
     {/* Ensure this remains inside the main div */}
    </div>
  );
}

export default Slider;
