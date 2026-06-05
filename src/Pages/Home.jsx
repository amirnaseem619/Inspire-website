import React from 'react';
import ImageSlider from '../Components/ImageSlider.jsx';
import SecondPart from '../Components/SecondPart.jsx';
import ThirdPart from '../Components/ThirdPart.jsx';
import FouthPart from '../Components/FouthPart.jsx';
import SliderImg from '../Components/Sliderimg.jsx';
import BackgroundImg from '../Components/BackgroundImg.jsx';
import ContactUs from '../Components/ContactUs.jsx';
import Slider from 'react-slick'; // Assuming you want to use react-slick

const Home = () => {
  // Configuration for react-slick Slider if needed
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div>
      <ImageSlider />
      <SecondPart />
      <ThirdPart />
      <FouthPart />
      <Slider {...settings}>
        <div>
          <h3>Slide 1</h3>
        </div>
        <div>
          <h3>Slide 2</h3>
        </div>
        <div>
          <h3>Slide 3</h3>
        </div>
        {/* Add more slides here */}
      </Slider>
      <SliderImg />
      <BackgroundImg />
      <ContactUs />
    </div>
  );
};

export default Home;
