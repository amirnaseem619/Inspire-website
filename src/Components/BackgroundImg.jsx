import React from 'react';
import Review from '../Components/Review.jsx';

// Importing images
import bg4 from '../Images/bg5.jpeg'; // Change to your desired background image

const BackgroundImg = () => {
  return (
    <div className="relative w-full mt-5 h-screen overflow-hidden flex flex-col justify-center items-center bg-gray-900">
      {/* Static Background Image */}
      <div
        className="w-full h-full bg-cover bg-center"
        style={{ backgroundImage: `url(${bg4})` }} // Use your desired background image here
      >
        {/* Content on top of the background image */}
        <div className="flex flex-col items-center justify-center h-full text-white">
         <Review/>
        </div>
      </div>
    </div>
  );
};

export default BackgroundImg;
