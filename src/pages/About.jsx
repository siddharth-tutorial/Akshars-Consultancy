import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../component/Header";
import Footer from "../component/Footer";
import {
  FaEye,
  FaRocket,
  FaCheck,
  FaCogs,
  FaLaptopCode,
  FaClipboardCheck,
  FaHandsHelping,
  FaLightbulb,
  FaBalanceScale,
} from "react-icons/fa";

import bgImage from "../assets/bg1.webp";
import Loader from "./Loader";
import { FaBuilding, FaCalculator, FaFileInvoice } from "react-icons/fa6";

const services = [
  {
    icon: <FaBalanceScale size={36} className="text-[#F5B800]" />,
    title: "Business Structuring",
    desc: "Choose the right business structure with expert company registration, taxation and compliance guidance.",
  
  },
  {
    icon: <FaLightbulb size={36} className="text-[#F5B800]" />,
    title: "Tax Strategy & Planning",
        desc: "Get professional tax planning services to manage tax liabilities and maintain financial compliance.",
  },
  {
    icon: <FaHandsHelping size={36} className="text-[#F5B800]" />,
    title: "Government Subsidy Advisory",
        desc: "Explore suitable government subsidy schemes with expert business finance and application guidance.",
  },
  {
    icon: <FaClipboardCheck size={36} className="text-[#F5B800]" />,
    title: "Compliance Health Check",
    desc: "Review your financial records and regulatory compliance to identify gaps and improve accuracy.",
  },
  {
    icon: <FaLaptopCode size={36} className="text-[#F5B800]" />,
    title: "Digital Filing Assistance",
     desc: "Simplify GST returns, income tax filing and essential financial documentation through digital support.",
  },
  {
    icon: <FaCogs size={36} className="text-[#F5B800]" />,
    title: "Process Optimization",
        desc: "Improve accounting and financial workflows with organized bookkeeping and compliance management.",
  },
];

const aboutPoints = [
  "Expert Tax Consultation",
  "Accurate Financial Reporting",
  "Reliable Accounting Support",
  "Timely Tax Filing Services",
  "Business Compliance Assistance",
  "Client-Focused Solutions",
];
const visionPoints = [
  {
    icon: <FaBuilding />,
    title: "Business Growth",
    desc: "Supporting businesses with practical financial guidance and professional consultancy.",
  },
  {
    icon: <FaFileInvoice />,
    title: "Financial Compliance",
    desc: "Helping individuals and businesses manage taxation and regulatory responsibilities.",
  },
];

function About() {
  
  const [loading, setLoading] = useState(true);

  // Scroll to top section
  useEffect(() => {
    const element = document.getElementById("about-section");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, [loading]);

  // Simulated loading (loader closes after 3 seconds)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }
  

  return (
    <div id="about-section">
      <Header />

      {/* =========================
    HERO / BANNER SECTION
========================== */}
      <section
          className="relative flex min-h-[260px] sm:min-h-[320px] md:min-h-[380px] items-center overflow-hidden bg-cover bg-center py-14 sm:py-20"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-[#0B2A4A]/80"></div>

          <div
            className="absolute right-0 top-0 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 20% 100%)",
            }}
          ></div>
  {/* Banner Content */}
   <div className="relative z-10 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      {/* Title */}
        <h1 className="text-center font-primary text-3xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
                About Us
              </h1>

      {/* Breadcrumb */}
      <nav
        className="mt-3 flex items-center justify-center gap-2 text-sm text-white sm:text-base md:justify-start"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="text-white no-underline transition hover:underline">
          Home
        </Link>
        <span className="text-white/80">&gt;</span>
        <span className="font-semibold text-[#F5B800]">About Us</span>
      </nav>
    </div>
  </div>
</section>
      {/* About Us Section */}
      
              <section className="mx-auto my-12 sm:my-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="order-2 md:order-1">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                Who We Are
              </span>

              <h2 className="text-xl  sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
                Trusted Tax & Financial Consultancy Services
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base text-justify">
                <strong>Akshar Tax Consultancy</strong> is a trusted tax
                consultant in Ahmedabad, Gujarat, providing professional
                taxation, accounting and financial consultancy services.
                We help individuals, startups and businesses with company
                registration, project finance, business loans, GST compliance,
                income tax filing, audit and assurance, and government
                subsidy guidance.
              </p>

              <h3 className="mb-4 text-lg font-bold text-[#0B2A4A] sm:text-xl">
                Our Core Consultancy Services
              </h3>

         <ul className="mb-6 grid gap-3 sm:grid-cols-2">
  {aboutPoints.map((item, index) => (
    <li
      key={index}
      className="flex items-start gap-2 text-sm leading-6 text-gray-600 sm:text-base"
    >
      <FaCheck className="mt-1 shrink-0 text-[#F5B800]" />
      <span>{item}</span>
    </li>
  ))}
</ul>
            </div>

            <div className="order-1 h-[260px] overflow-hidden rounded-2xl shadow-lg sm:h-[350px] md:order-2 md:h-[430px]">
              <img
               src="https://avatars.mds.yandex.net/i?id=ba83c359c06a2e7419744f9466ec5c0edb66c543-10465625-images-thumbs&n=13" alt="Akshar Tax Consultancy professional tax and financial services"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

      {/* Mission & Vision */}
      
<section className="mx-auto my-12 max-w-7xl px-4 sm:my-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-[#0B2A4A] p-6 shadow-xl sm:p-8 md:p-10">
            <div className="mb-8 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                Our Purpose
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                Our Vision & Mission
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-2 md:gap-10">
              {/* VISION */}
              <div className="relative text-center md:border-r md:border-white/20 md:pr-8 md:text-left">
                <FaEye className="mx-auto mb-4 text-3xl text-[#F5B800] md:mx-0" />

                <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
                  Our Vision
                </h3>

                <p className="text-sm leading-7 text-gray-300 sm:text-base">
                  Our vision is to make tax, GST and financial consultancy
                  services simple and accessible for individuals and
                  businesses. We aim to build lasting relationships through
                  transparent guidance, professional expertise and reliable
                  financial solutions.
                </p>
              </div>

              {/* MISSION */}
              <div className="text-center md:pl-2 md:text-left">
                <FaRocket className="mx-auto mb-4 text-3xl text-[#F5B800] md:mx-0" />

                <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
                  Our Mission
                </h3>

                <p className="text-sm leading-7 text-gray-300 sm:text-base">
                  Our mission is to support businesses and individuals with
                  reliable GST consultancy, income tax filing, accounting,
                  business registration and financial advisory services. We
                  strive to simplify compliance and help clients make informed
                  financial decisions.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-white/20 pt-7 sm:grid-cols-2">
              {visionPoints.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-xl text-[#F5B800]">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="mb-1 font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-sm leading-6 text-gray-300">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* Services */}
      
  <section className="mx-auto my-12 max-w-7xl px-4 sm:my-16 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
              What We Offer
            </span>

            <h2 className="text-xl  sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
              Professional Tax & Financial Consultancy Services
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Explore our tax consultancy services in Ahmedabad, designed to
              support business registration, tax planning, GST compliance,
              financial management and government subsidy assistance. We
              provide practical guidance to help businesses maintain accurate
              records and meet their financial obligations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={index}
                className="group flex h-full flex-col items-center rounded-xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B800]/50 hover:shadow-lg sm:p-7"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B2A4A]/5 text-3xl text-[#F5B800] transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#0B2A4A]">
                  {service.icon}
                </div>

                <h3 className="mb-3 text-lg font-bold leading-snug text-[#0B2A4A] sm:text-xl">
                  {service.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600 sm:text-base">
                  {service.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="mx-auto mb-12 max-w-7xl px-4 sm:mb-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0B2A4A] px-5 py-9 text-center sm:px-10 sm:py-12">
            <FaCalculator className="mx-auto mb-4 text-3xl text-[#F5B800]" />

            <h2 className="mx-auto max-w-3xl text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
              Need Professional Tax & Financial Guidance?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              Connect with Akshar Tax Consultancy for reliable GST, income
              tax, accounting and financial consultancy services.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#F5B800] px-7 py-3 text-sm font-bold text-[#0B2A4A] no-underline transition hover:bg-white sm:text-base"
            >
              Contact Us
            </Link>
          </div>
        </section>
      <Footer />
    </div>
  );
}

export default About;