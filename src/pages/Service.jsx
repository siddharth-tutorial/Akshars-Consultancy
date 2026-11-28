import { FaArrowRight, FaGlobeEurope, FaMoneyCheckAlt, FaUniversity } from "react-icons/fa";
import { FaCoins, FaFileInvoiceDollar, FaPen } from "react-icons/fa6";

  import Header from "../component/Header";
  import Footer from "../component/Footer";
   
  import { motion } from "framer-motion";
  import bgImage from "../assets/bg1.webp";
function Service() {
  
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
    <div className="min-h-screen bg-[#F8FAFC]">
      <Header />

      {/* Hero Section */}
      {/* =========================
    HERO / BANNER SECTION
========================== */}
<section
  className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[340px] sm:py-20 md:min-h-[380px] md:py-24"
  style={{ backgroundImage: `url(${bgImage})` }}
>
  {/* Dark Navy Background Overlay */}
  <div className="absolute inset-0 z-10 bg-[#0B2A4A]/75"></div>

  {/* Right Side Clip-Path Overlay */}
  <div
    className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
    style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 20% 100%)" }}
  ></div>

  

  {/* Banner Content */}
  <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col items-center md:items-start">
      {/* Title */}
     <h1 className="text-center font-primary text-3xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl"> OUR SERVICES
</h1>

      {/* Breadcrumb */}
      <nav
        className="mt-3 flex items-center justify-center text-sm font-medium text-white sm:text-base md:justify-start"
        aria-label="Breadcrumb"
      >
        <ol className="inline-flex items-center space-x-2">
          <li>
            <a
              href="/"
              className="text-white transition-all hover:underline"
            >
              Home
            </a>
          </li>
          <li className="flex items-center text-white">
            <span className="mx-2 text-white/80">&gt;</span>
            <span className="font-semibold text-[#F5B800]">Our Services</span>
          </li>
        </ol>
      </nav>
    </div>
  </div>
</section>

      {/* Services Grid Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl text-center sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
            Professional Tax & Financial Consultancy Services
          </h2>
          <p className="text-gray-600 text-center mb-5 sm:mb-6 text-sm sm:text-base md:text-[17px] leading-7">
                Akshar Tax Consultancy offers reliable tax consultancy services
            in Ahmedabad, including income tax return filing, GST consultancy,
            accounting, bookkeeping, audit, financial consultancy, MSME
            registration, government subsidy guidance, project finance and
            business advisory to support business growth.
          </p>

{/* Services Grid Section */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-6 lg:gap-x-8 gap-y-12 sm:gap-y-14 lg:gap-y-16 pt-4">
  {services.map((service, index) => (
    <motion.div
      key={index}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onClick={() => (window.location.href = service.link)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.location.href = service.link;
        }
      }}
      className="group relative w-full flex flex-col pt-3 cursor-pointer"
    >
      {/* Image Container */}
      <div className="overflow-hidden rounded-2xl aspect-[4/3] w-full shadow-sm">
        <img
          src={service.image}
          alt={`${service.title} - Akshar Tax Consultancy Ahmedabad`}
          loading="lazy"
          className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Service Content Card */}
      <div className="relative bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] p-5 sm:p-6 md:p-7 text-center mx-3 sm:mx-4 lg:mx-5 -mt-16 sm:-mt-20 z-10 rounded-2xl flex-1 flex flex-col justify-between border border-gray-100/40 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_15px_35px_rgba(0,0,0,0.1)]">
        <div>
          {/* Service Icon */}
          <div className="text-[#F5B800] text-3xl mb-3 flex justify-center">
            {service.icon}
          </div>

          {/* Service Title */}
          <h3 className="text-lg md:text-xl font-bold text-[#0B2A4A] mb-3">
            {service.title}
          </h3>

          {/* Service Description */}
          <p className="text-gray-500 text-[13px] md:text-sm leading-relaxed mb-5">
            {service.des}
          </p>
        </div>

        {/* Read More Button */}
        <div className="flex justify-center mt-auto">
          <span className="bg-[#F5B800] w-10 h-10 flex items-center justify-center rounded-full shadow-sm transition-all duration-300 transform-gpu group-hover:bg-[#e0a800] group-hover:scale-110">
            <FaArrowRight className="text-black text-xs" />
          </span>
        </div>
      </div>
    </motion.div>
  ))}
</div>

          
        </div>
      </section>

      <Footer />
    </div>

  );
}

export default Service;
