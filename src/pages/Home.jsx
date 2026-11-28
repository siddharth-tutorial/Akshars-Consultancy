import React, { useEffect, useState } from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";

import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaAward,
  FaCoins,
  FaFileInvoiceDollar,
  FaPen,
} from "react-icons/fa6";

import img6 from "../assets/img-6.jpg";
import img7 from "../assets/teams.avif";
import HomeSlider from "../component/HomeSlider";

import {
  FaGlobeEurope,
  FaMoneyCheckAlt,
  FaUniversity,
} from "react-icons/fa";

import { Link } from "react-router-dom";
import TestimonialSection from "../component/testimonial";

/* =========================================================
   ANIMATION
========================================================= */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

/* =========================================================
   COUNTER
========================================================= */

const useCounter = (end, trigger) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;

    let start = 0;
    const increment = end / 50;

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end, trigger]);

  return count;
};

/* =========================================================
   HOME
========================================================= */

const Home = () => {
  const [startCount, setStartCount] = useState(false);

  const years = useCounter(10, startCount);

  /* =======================================================
     SERVICES DATA
  ======================================================= */

  const services = [
    {
      title: "Book Keeping Services",
      icon: <FaPen />,
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600",
      link: "/service/bookeeping",
      des: "Maintain accurate bookkeeping records to support financial management and informed business decisions.",
    },
    {
      title: "Financial Consulting",
      icon: <FaUniversity />,
      image:
        "https://avatars.mds.yandex.net/get-altay/12813969/2a0000018e16a8c1a6609b070fa83c18bac9/XXL_height",
      link: "/service/msme",
          des: "Get professional financial consulting for business planning, funding guidance and smarter decisions.",
    },
    {
      title: "Income Tax Return",
      icon: <FaMoneyCheckAlt />,
      image:
        "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=600",
      link: "/service/taxreturn",
        des: "Access reliable income tax return filing support for accurate and timely submissions.",
    },
    {
      title: "Audit & Assurance",
      icon: <FaCoins />,
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=600",
      link: "/service/audit",
       des: "Choose dependable audit and assurance services for transparent and accurate financial reporting.",
    },
    {
      title: "Payroll Management",
      icon: <FaFileInvoiceDollar />,
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600",
      link: "/service/payroll",
       des: "Simplify payroll management with accurate salary processing, employee records and compliance support."
    },
    {
      title: "International Accounting",
      icon: <FaGlobeEurope />,
      image:
        "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=600",
      link: "/service/foreign",
          des: "Manage global accounts with international accounting support and compliant financial reporting solutions.",
    },
  ];
  

  return (
    <div className="overflow-x-hidden font-primary w-full max-w-full">
      {/* HEADER */}
      <Header />

      {/* HERO SLIDER */}
      <div className="w-full overflow-hidden">
        <HomeSlider />
      </div>

      {/* ABOUT SECTION */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        onViewportEnter={() => setStartCount(true)}
        viewport={{ once: true, amount: 0.2 }}
        className="bg-gray-100 py-10 sm:py-14 md:py-20 lg:py-24 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14 items-center">
          
          {/* LEFT IMAGE & COUNTER AREA */}
          <div className="w-full space-y-3 sm:space-y-4 md:space-y-6">
            {/* Main Team Image */}
            <div className="w-full overflow-hidden rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg">
              <img
                src={img7}
                className="w-full h-52 sm:h-72 md:h-88 lg:h-[400px] object-cover rounded-xl sm:rounded-2xl"
                alt="Akshar Tax Consultancy Team"
                loading="lazy"
              />
            </div>

            {/* Bottom 2 Columns: Counter + Secondary Image */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              {/* Counter Card */}
              <div className="bg-black text-white rounded-xl sm:rounded-2xl p-3 sm:p-5 md:p-8 shadow-lg flex flex-col items-center justify-center text-center min-h-[140px] sm:min-h-[180px] md:min-h-[220px]">
                <FaAward className="text-2xl sm:text-4xl md:text-5xl text-[#F5B800] mb-1.5 sm:mb-2 md:mb-3" />
                <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-primary leading-none">
                  {years}+
                </h2>
                <p className="text-[11px] sm:text-xs md:text-sm text-gray-300 mt-1.5 sm:mt-2 leading-tight">
                  Years Of Experience
                </p>
              </div>

              {/* Secondary Office Image */}
              <div className="overflow-hidden rounded-xl sm:rounded-2xl shadow-lg h-full min-h-[140px] sm:min-h-[180px] md:min-h-[220px]">
                <img
                  src={img6}
                  className="rounded-xl sm:rounded-2xl w-full h-full object-cover"
                  alt="Akshar Tax Consultancy Office"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT AREA */}
          <div className="w-full mt-2 lg:mt-0">
            <h4 className="text-[#F5B800] uppercase tracking-wider text-xs sm:text-sm font-semibold mb-2">
              About Akshar Tax & GST Consultancy in Ahmedabad
            </h4>

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
                  Your Trusted Partner for Tax, GST & Financial Solutions in Ahmedabad            </h1>

           <p className="text-gray-600 mb-5 sm:mb-6 text-sm sm:text-base md:text-[17px] leading-7 text-justify">
              Akshar Tax Consultancy is a trusted tax and financial consultancy with over 10 years of experience in providing professional taxation and accounting solutions. Based in Nikol, Ahmedabad, we specialize in GST consultancy, income tax return filing, tax planning, bookkeeping, auditing, MSME registration and government subsidy guidance. Our experienced team helps individuals, startups and businesses manage financial compliance and make informed financial decisions. We are committed to delivering reliable, transparent and result-oriented consultancy services across Ahmedabad and Gujarat.
            </p>

            {/* Checkpoints Grid */}
           <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2.5 sm:gap-4 mb-6 sm:mb-8">
            {[
           "10+ Years of Tax Consultancy Experience",
         "Expert GST & Income Tax Services",
         "Reliable Accounting & Bookkeeping",
           "MSME & Government Subsidy Support",
        ].map((item, i) => (
           <div key={i} className="flex items-center gap-2.5 min-w-0">
            <span className="shrink-0 w-2 h-2 bg-[#F5B800] rounded-full" />
            <p className="text-gray-700 text-xs sm:text-sm font-medium leading-tight">
                  {item}
            </p>
       </div>
      ))}
    </div>

            {/* Progress Bars */}
           {/* Progress Bars */}
<div className="space-y-4 sm:space-y-5">
  {[
    { title: "Tax & GST Consultancy", value: 95 },
    { title: "Income Tax Planning", value: 90 },
  ].map((item, i) => (
    <div key={i}>
      <div className="flex justify-between text-xs sm:text-sm mb-1.5 font-medium">
        <span className="text-gray-700">{item.title}</span>
        <span className="text-gray-900 font-semibold">{item.value}%</span>
      </div>

      <div className="relative w-full h-2 sm:h-2.5 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${item.value}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-[#F5B800] h-full rounded-full"
        />
      </div>
    </div>
  ))}
</div>
          </div>
        </div>
      </motion.section>

      {/* SERVICES SECTION */}
      <div className="bg-gray-100 font-primary overflow-hidden">
        {/* Services Header Banner */}
        <div className="bg-[#0B2A4A] text-white py-8 sm:py-12 md:py-16 px-4 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#fff] mb-3 sm:mb-5 leading-snug sm:leading-tight">
            Our Services
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Professional Tax & Accounting Services by Akshar Tax Consultancy
          </p>
        </div>

        {/* Services Cards Container */}
        <section className="py-8 sm:py-14 md:py-20 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Top Text */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center mb-8 sm:mb-12"
            >
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
                What We Offer
              </h2>
              <p className="text-gray-500 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed px-2">
            Akshar Tax Consultancy provides tax, GST, accounting and financial services to support business growth. We help individuals and businesses with income tax filing, GST compliance, MSME registration, subsidy guidance and bookkeeping for smooth financial management.
              </p>
            </motion.div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 sm:gap-y-12">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.1 }}
                  className="group relative w-full"
                >
                  <Link
                    to={service.link}
                    className="block text-inherit no-underline w-full"
                  >
                    {/* Service Image */}
                    <div className="overflow-hidden rounded-xl sm:rounded-2xl w-full">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        className="w-full h-44 sm:h-52 md:h-60 lg:h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Service Info Box */}
                    <div className="relative bg-white shadow-md sm:shadow-lg p-5 sm:p-6 md:p-7 text-center mx-3 sm:mx-4 -mt-6 sm:-mt-10 z-10 transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl rounded-xl min-h-[220px] sm:min-h-[245px] flex flex-col items-center">
                      {/* Icon */}
                      <div className="text-[#F5B800] text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 flex justify-center transition-transform duration-300 group-hover:scale-110">
                        {service.icon}
                      </div>

                      {/* Title */}
                      <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#0B2A4A] mb-2 group-hover:text-[#F5B800] transition-colors leading-snug">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-500 text-xs sm:text-sm mb-4 leading-relaxed flex-grow line-clamp-3 sm:line-clamp-none">
                        {service.des}
                      </p>

                      {/* Action Arrow */}
                      <div className="flex justify-center mt-auto">
                        <div className="bg-[#F5B800] w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center rounded-full shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:-rotate-45">
                          <FaArrowRight className="text-black text-xs sm:text-sm" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="text-center mt-8 sm:mt-12 md:mt-16"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#F5B800] text-black px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base hover:bg-yellow-400 active:scale-95 transition-all shadow-md min-h-[44px]"
              >
                Get Free Consultation
              </Link>
            </motion.div>
          </div>
        </section>
      </div>

      {/* TESTIMONIAL SECTION */}
      <div className="w-full overflow-hidden">
        <TestimonialSection />
      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default Home;