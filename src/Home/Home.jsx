import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import LovedByCustomers from "../lovedby/Lovedby";
import WatchAndShop from "./WatchAndShop";
import FeaturesSection from "./Features";
import OurPhilosophy from "./OurPhlisophy";
import ShopByCategory from "./ShopByCategory";
import ShopBywell from "./ShopBywell";
import OurStory from "./OurStory";
import Blog from "./Blog";
import Testimonial from "./Testimonial";
import AwardsSection from "./Award";
import Newsletter from "./Newsletter";

const slides = [
  {
    id: 1,
    image: banner1,
   
  },
  {
    id: 2,
    image: banner2,
  
  },
  {
    id: 3,
    image: banner3,

  },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent((current + 1) % slides.length);
  };

  return (
    <>
    <div className="relative w-full h-[45vh] sm:h-[50vh] md:h-[60vh] lg:h-[65vh] overflow-hidden">

      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full shrink-0 relative h-full">
            
            {/* Image */}
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25 flex items-center">
              
              {/* Content */}
              <div className="px-4 sm:px-8 md:px-12 lg:px-16 max-w-xl text-white">
                
                <p className="italic text-xs sm:text-sm md:text-base mb-2">
                  {slide.subtitle}
                </p>

                <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-semibold mb-2 leading-tight">
                  {slide.title}
                </h1>

                <p className="text-xs sm:text-sm md:text-lg mb-3">
                  {slide.desc}
                </p>

               
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="hidden sm:flex items-center justify-center absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/70 p-1.5 sm:p-2 rounded-full"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="hidden sm:flex items-center justify-center absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/70 p-1.5 sm:p-2 rounded-full"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 sm:bottom-3 w-full flex justify-center gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 w-2 rounded-full cursor-pointer ${
              current === index ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    
    </div>
      <LovedByCustomers />
      <WatchAndShop />
      <FeaturesSection />
      <OurPhilosophy />
      <ShopByCategory />
      <ShopBywell />
      <OurStory />
      <Blog />
      <Testimonial />
      <AwardsSection />
      <Newsletter />
    </>
  );
};

export default HeroCarousel;