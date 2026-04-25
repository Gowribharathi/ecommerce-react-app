import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";
import { Autoplay } from "swiper/modules";

const Carousel = () => {
  return (
    <div className="max-w-6xl mx-auto h-[200px] sm:h-[280px] md:h-[380px] lg:h-[450px] overflow-hidden rounded-xl shadow-md">
      
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        className="h-full w-full"
      >

        {/* 🔹 Slide 1 - Center Right */}
        <SwiperSlide className="h-full">
          <div className="relative h-full">
            
            <img
              src={banner1}
              className="w-full h-full object-cover object-left transition-transform duration-700 hover:scale-105"
              alt="Banner 1"
            />

            <div className="absolute inset-0 bg-gradient-to-l from-black/60  to-transparent  flex items-center justify-center sm:justify-end">
              
              <div className="px-4 sm:px-0 sm:mr-16 max-w-md text-center sm:text-right">
                
                <h2 className="text-white text-2xl sm:text-3xl font-bold mb-3 leading-tight">
                  Big Sale 🔥
                </h2>

                <p className="text-white mb-4 text-sm sm:text-base">
                  Premium skincare & makeup just for you</p>
                 <p className="text-white mb-4 text-sm sm:text-base">Up to 50% off on selected items
                </p>

                <button className="bg-white text-black px-4 py-2 rounded-md font-semibold hover:bg-gray-200 transition duration-300">
                  Shop Now
                </button>

              </div>
            </div>

          </div>
        </SwiperSlide>

        {/* 🔹 Slide 2 - Center Right */}
        <SwiperSlide className="h-full">
          <div className="relative h-full">
            
            <img
              src={banner2}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
              alt="Banner 2"
            />

            <div className="absolute inset-0 bg-gradient-to-l from-black/60 to-transparent flex items-center justify-center sm:justify-end">
              
              <div className="px-4 sm:px-0 sm:mr-16 max-w-md text-center sm:text-right">
                
                <div className="text-white text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
                  <h4>New Arrivals ✨</h4>
                  <p className="text-lg">Designed for comfort & elegance</p>
                </div>

              </div>
            </div>

          </div>
        </SwiperSlide>

        {/* 🔹 Slide 3 - Top Right */}
        <SwiperSlide className="h-full">
          <div className="relative h-full">
            
            <img
              src={banner3}
              className="w-full h-full object-cover object-right transition-transform duration-700 hover:scale-105"
              alt="Banner 3"
            />

            <div className="absolute inset-0 flex items-start justify-end">
              
              <div className="mt-6 mr-6 sm:mt-10 sm:mr-16 text-right">
                
                <h2 className="text-black text-xl sm:text-2xl md:text-3xl font-bold leading-tight">
                  Everyday Essentials at Best Prices <br/>
                  Limited Offer ⚡
                </h2>

              </div>
            </div>

          </div>
        </SwiperSlide>

      </Swiper>
    </div>
  );
};

export default Carousel;