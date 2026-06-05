import React from 'react';
import Slider from 'react-slick';
import { FaStar } from 'react-icons/fa'; // Import star icon

const reviews = [
  {
    stars: 5,
    review: "Excellent service! Highly recommend.",
    name: "Asadullah Khan",
  },
  {
    stars: 4,
    review: "Very professional and quick turnaround.",
    name: "Sana Ullah",
  },
  {
    stars: 4,
    review: "Great value for money. Will use again.",
    name: "Charlie Brown",
  },
  // Add more reviews as needed
];

const ReviewsSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    appendDots: dots => (
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <ul style={{ margin: '0' }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div
        style={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          backgroundColor: 'gray',
        }}
      />
    ),
  };

  return (
    <div className="flex items-center justify-center h-screen"> {/* Centering container */}
      <div className="relative text-center w-full max-w-4xl p-8"> {/* Adjust width and padding */}
        <Slider {...settings} className="relative">
          {reviews.map((review, index) => (
            <div key={index} className="p-8 bg-white rounded-lg shadow-lg h-[400px] flex flex-col items-center justify-center"> {/* Height and layout */}
              <div className="flex flex-col items-center justify-center h-full"> {/* Ensure full height */}
                <p className="text-lg text-gray-700 mb-4">{review.review}</p> {/* Review text */}
                <div className="flex justify-center items-center mb-4"> {/* Stars container */}
                  {[...Array(5)].map((_, starIndex) => (
                    <FaStar
                      key={starIndex}
                      className={`h-6 w-6 ${starIndex < review.stars ? 'text-yellow-400' : 'text-gray-300'}`} // Star size
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500">{review.name}</p> {/* Reviewer's name */}
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default ReviewsSlider;
