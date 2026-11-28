
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaChartSimple, FaBagShopping, FaMobile } from "react-icons/fa6";

// Swiper CSS
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

/* ---------------- SLIDER DATA ---------------- */
const slides = [
  {
    heading: "Expert Tax & Financial Solutions in Ahmedabad",
    subtext: "We provide reliable accounting, GST, income tax and financial consultancy services in Nikol, Ahmedabad.",
    buttonText: "Explore Services",
    link: "/service",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    heading: "Grow Your Business with Smart Financial Planning",
    subtext: "Get expert MSME registration, business finance and government subsidy consultancy in Ahmedabad.",
    buttonText: "Get Started",
    link: "/contact",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80",
  },
  {
    heading: "Reliable GST & Tax Consultancy in Nikol",
    subtext: "Simplify income tax filing, GST returns and accounting compliance with our expert guidance in Ahmedabad.",
    buttonText: "Learn More",
    link: "/about",
    image:
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1600&q=80",
  },
];

/* ---------------- CARD COMPONENT ---------------- */
const Card = ({ icon, title, desc, link = "#" }) => {
  return (
    <Link
      to={link}
      className="relative group bg-white/95 backdrop-blur-md shadow-lg rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl block"
    >
      {/* Hover Background */}
      <div className="absolute inset-0 bg-yellow-400 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-0" />

      <div className="relative z-10 px-5 py-8 md:px-6 md:py-10 flex flex-col items-center text-center">
        {/* Icon */}
        <div className="mb-4 text-yellow-500 group-hover:text-[#0B2A4A] text-3xl md:text-4xl transition-colors duration-300">
          {icon}
        </div>

        {/* Title */}
        <h3 className="font-primary text-base md:text-lg font-semibold text-gray-800 group-hover:text-white mb-2 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="font-secondary text-gray-600 group-hover:text-white text-xs md:text-sm leading-relaxed transition-colors">
          {desc}
        </p>

        {/* Read More */}
        <div className="mt-4 font-secondary font-semibold text-xs md:text-sm tracking-wider text-gray-800 group-hover:text-white transition-colors">
          READ MORE →
        </div>
      </div>
    </Link>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */
const HomeSlider = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="font-secondary w-full overflow-hidden">
      {/* ---------------- SLIDER ---------------- */}
      <section className="relative h-[80vh] min-h-[520px] md:h-[90vh]">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
          className="h-full w-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx} className="relative overflow-hidden">
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/85 z-10" />

              {/* Image */}
              <img
                src={slide.image}
                className="h-full w-full object-cover object-center scale-105"
                alt={slide.heading}
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 sm:px-8 pb-12 md:pb-0">
                {/* Heading */}
                <motion.h1
                  initial={{ opacity: 0, y: -40 }}
                  animate={active === idx ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7 }}
                  className="font-primary text-2xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-5 text-white leading-tight max-w-3xl"
                >
                  {slide.heading}
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={active === idx ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="font-secondary text-gray-300 text-sm sm:text-base md:text-lg max-w-xl mb-6 md:mb-8 px-2"
                >
                  {slide.subtext}
                </motion.p>

                {/* Button */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={active === idx ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <Link
                    to={slide.link}
                    className="bg-yellow-400 text-black px-6 py-2.5 md:px-8 md:py-3 rounded-full text-sm md:text-base font-semibold hover:bg-yellow-300 transition-all inline-block shadow-md active:scale-95"
                  >
                    {slide.buttonText}
                  </Link>
                </motion.div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination Styling */}
        <style>{`
          .swiper-pagination {
            bottom: 3.5rem !important;
          }
          @media (min-width: 768px) {
            .swiper-pagination {
              bottom: 6rem !important;
            }
          }
          .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: #fff;
            opacity: 0.5;
            transition: all 0.3s ease;
          }
          .swiper-pagination-bullet-active {
            background: #F5B800;
            opacity: 1;
            transform: scale(1.25);
            width: 24px;
            border-radius: 6px;
          }
        `}</style>
      </section>

      {/* ---------------- CARDS ---------------- */}
      <section className="relative z-30 -mt-12 md:-mt-20 px-4 sm:px-6 md:px-16 max-w-6xl mx-auto pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
          <Card
            link="/contact"
            icon={<FaChartSimple />}
            title="Tax Planning Services"
            desc="Get expert tax planning and income tax consultancy in Ahmedabad to reduce tax liabilities and ensure timely compliance."
          />

          <Card
            link="/contact"
            icon={<FaBagShopping />}
            title="GST Consultancy Services"
            desc="Simplify GST registration, return filing and GST compliance with professional GST consultancy services in Nikol, Ahmedabad."
          />

          <Card
            link="/contact"
            icon={<FaMobile />}
            title="Financial Consultancy Services"
            desc="Get expert financial and subsidy consultancy to manage your finances in Ahmedabad."
          />
        </div>
      </section>
    </div>
  );
};

export default HomeSlider;