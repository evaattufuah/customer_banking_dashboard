import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // Swiper core CSS
import "swiper/css/autoplay"; 
import jump from "./assets/image/jump.jpg";
import hands from "./assets/image/hands.jpg"; 
import woman from "./assets/image/woman.jpg"; 

// import preview from "./assets/image/preview.png";

import money from "./assets/image/money.jpg";

// import the Autoplay module
import { Autoplay } from "swiper/modules";

const AutoPlaySlider = () => {
  return (
    <div className="w-full h-[300px]">
      {/* Adjust height as needed */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{
          delay: 2500, // 2.5 seconds
          disableOnInteraction: false, // keeps autoplay even after interaction
        }}
        loop={true} // infinite loop
      >
        <SwiperSlide>
          <img
            src={hands} // ← Use curly braces to insert the imported image
            alt="Slide 1"
            className="w-full h-[450px] object-cover rounded-xl "
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={jump}
            alt="Slide 2"
            className="w-full h-[450px] object-cover rounded-xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={money}
            alt="Slide 3"
            className="w-full h-[450px] object-cover rounded-xl"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={woman}
            alt="Slide 3"
            className="w-full h-[450px] object-cover rounded-xl"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default AutoPlaySlider;
