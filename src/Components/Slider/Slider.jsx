import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import happyPetOwner from "../../assets/happy-pet-owners.png";
import petGrooming from "../../assets/pet-grooming.png";
import connectPet from "../../assets/connect-pet.png";
import pet1 from "../../assets/pet1.png";
import pet2 from "../../assets/pet2.png";
import pet3 from "../../assets/pet3.png";
import "animate.css";

const slides = [
  {
    id: 1,
    image: pet1,
    title: "For Your Best Friend",
    subtitle: "Only The Best",
    text: "Because they deserve love, care, and happiness — every day.",
  },
  {
    id: 2,
    image: pet2,
    title: "Gentle Grooming, Happy Pets",
    subtitle: "Care You Can Trust",
    text: "Professional grooming that keeps tails wagging and hearts smiling.",
  },
  {
    id: 3,
    image: pet3,
    title: "Love. Comfort. WarmPaws.",
    subtitle: "Always With You",
    text: "Your pet’s second home, filled with care and compassion.",
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Swiper
      loop={true}
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      className="w-full h-[500px] md:h-[500px]"
    >
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <SwiperSlide key={slide.id}>
            <div className="flex flex-col md:flex-row items-center justify-between bg-[#FDFCFB] px-6 md:px-20 py-20">
              {/* Left Text Section */}
              <div
                className={`md:w-1/2 text-center md:text-left space-y-4 transition-all duration-700 ${
                  isActive
                    ? "animate__animated animate__fadeInLeft"
                    : "opacity-0"
                }`}
              >
                <p className="text-pink-500 font-semibold tracking-wide">
                  {slide.subtitle}
                </p>
                <h1 className="text-4xl md:text-6xl font-extrabold text-[#2E3152] leading-tight">
                  {slide.title}
                </h1>
                <p className="text-gray-600 text-lg md:text-xl max-w-md mx-auto md:mx-0">
                  {slide.text}
                </p>
                <button className="mt-5 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 px-6 rounded-full transition-all shadow-md">
                  LEARN MORE
                </button>
              </div>

              {/* Right Image Section */}
              <div
                className={`md:w-1/2 flex justify-center mt-6 md:mt-0 transition-all duration-700`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="rounded-3xl shadow-lg w-[90%] md:w-[80%] h-auto object-cover"
                />
              </div>
            </div>
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default HeroSlider;
