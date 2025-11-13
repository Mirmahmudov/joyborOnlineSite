import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const Images = () => {
  return (
    <>
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide className="">
          <img
            src="http://t2.gstatic.com/licensed-image?q=tbn:ANd9GcR1BtRkJw0LrbdO6SLSeyEj7x8CVI5FnHC6dB3auOkLF-QSi6gC0ZOXufKzw5Wlb-OMJ6wq4YNl57Kdh5q9fk8"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide >
          <img
            src="http://t2.gstatic.com/licensed-image?q=tbn:ANd9GcR1BtRkJw0LrbdO6SLSeyEj7x8CVI5FnHC6dB3auOkLF-QSi6gC0ZOXufKzw5Wlb-OMJ6wq4YNl57Kdh5q9fk8"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src="https://www.buyrentkenya.com/discover/wp-content/uploads/2022/06/brk-blog-4reasons-why.png"
            alt=""
          />
        </SwiperSlide>
      </Swiper>
    </>
  );
};

export default Images;
