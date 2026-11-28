import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  FaCheck,
  FaShieldAlt,
  FaBusinessTime,
  FaUserTie,
  FaWhatsapp,
} from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { HiX } from "react-icons/hi";

import Header from "../../component/Header";
import Footer from "../../component/Footer";
import Loader from "../Loader";

import b3 from "../../assets/b-3.jpg";
import bgImage from "../../assets/bg1.webp";
import vector from "../../assets/popup.webp";

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

const auditServices = [
  "Tax Compliance Audits",
  "GST and Return Accuracy Checks",
  "TDS and TCS Filing Reviews",
  "Financial Control Evaluations",
  "Regulatory and Document Compliance",
  "Internal Audit and Risk Assessment",
];

const auditSteps = [
  {
    step: "01",
    title: "Initial Consultation",
    desc: "We understand your business requirements and identify your audit objectives.",
  },
  {
    step: "02",
    title: "Financial Document Review",
    desc: "We review financial documents, accounting records and relevant tax returns.",
  },
  {
    step: "03",
    title: "Tax Compliance Verification",
    desc: "We examine GST, TDS and income tax compliance records for accuracy.",
  },
  {
    step: "04",
    title: "Audit Reports and Insights",
    desc: "We provide audit observations and relevant insights based on reviewed records.",
  },
  {
    step: "05",
    title: "Recommendations and Support",
    desc: "We suggest practical improvements to strengthen financial accuracy and compliance.",
  },
];

const reasons = [
  {
    icon: <FaShieldAlt />,
    title: "Confidential and Ethical Services",
    desc: "We handle financial information with professional care and confidentiality.",
  },
  {
    icon: <FaBusinessTime />,
    title: "Business-Focused Audit Support",
    desc: "We provide practical audit guidance based on your business requirements.",
  },
  {
    icon: <FaUserTie />,
    title: "Reliable Tax Compliance Guidance",
    desc: "We support businesses with tax compliance reviews and financial documentation.",
  },
];

function Audit() {
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [statusMessage, setStatusMessage] = useState({
    type: "",
    text: "",
  });

  // SEO metadata
  useEffect(() => {
    document.title =
      "Audit and Assurance Services in Ahmedabad | Akshar Tax";

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content =
      "Get reliable audit and assurance services in Ahmedabad with expert support for GST compliance, tax audits and financial record verification.";

    let robots = document.querySelector('meta[name="robots"]');

    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }

    robots.content = "index, follow";

    return () => {
      document.title = "Akshar Tax Consultancy";
    };
  }, []);

  // Page loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Open brochure modal
  const openModal = () => {
    setShowModal(true);
    setStatusMessage({ type: "", text: "" });

    setTimeout(() => {
      setAnimateIn(true);
    }, 20);
  };

  // Close brochure modal
  const closeModal = () => {
    setAnimateIn(false);

    setTimeout(() => {
      setShowModal(false);
      setStatusMessage({ type: "", text: "" });
    }, 300);
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    const formElement = e.target;
    const formData = new FormData(formElement);

    const userSubject = formData.get("subject");

    formData.set(
      "access_key",
      "e25a4771-1394-4f98-96e0-badcdd4f8e79"
    );

    formData.set(
      "from_name",
      "Akshar Tax Consultancy Website"
    );

    formData.set(
      "subject",
      `Audit Brochure Request - ${userSubject}`
    );

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setStatusMessage({
          type: "success",
          text: "Thank you! Your inquiry has been submitted successfully.",
        });

        window.open(
          "/Akshar_Tax_Consultancy_Brochure.pdf",
          "_blank",
          "noopener,noreferrer"
        );

        setTimeout(() => {
          closeModal();
          formElement.reset();
        }, 2500);
      } else {
        setStatusMessage({
          type: "error",
          text:
            data.message ||
            "Unable to submit your inquiry. Please try again.",
        });
      }
    } catch (error) {
      console.error("Brochure inquiry error:", error);

      setStatusMessage({
        type: "error",
        text: "Network error. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden font-sans">
      <Header />

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[340px] md:min-h-[380px] md:py-24"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 z-10 bg-[#0B2A4A]/80" />

        <div
          className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 20% 100%)",
          }}
        />

        <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-center font-primary text-4xl font-bold leading-tight text-white sm:text-5xl md:text-left md:text-6xl">
              Audit and Assurance Services 
            </h1>

            <nav
              className="mt-4 flex justify-center md:justify-start"
              aria-label="Breadcrumb"
            >
              <ol className="flex flex-wrap items-center text-sm text-white sm:text-base">
                <li>
                  <a href="/" className="hover:underline">
                    Home
                  </a>
                </li>

                <li>
                  <span className="mx-2">&gt;</span>
                </li>

                <li>
                  <a
                    href="/service"
                    className="hover:underline"
                  >
                    Services
                  </a>
                </li>

                <li>
                  <span className="mx-2">&gt;</span>
                </li>

                <li
                  className="font-semibold text-[#F5B800]"
                  aria-current="page"
                >
                  Audit and Assurance
                </li>
              </ol>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* ================= INTRODUCTION SECTION ================= */}

      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
          >
            <span className="mb-3 inline-block font-semibold uppercase tracking-wider text-[#F5B800]">
              Professional Financial Support
            </span>

            <h2 className="mb-5 text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl">
            Professional Audit and Assurance Services in Ahmedabad
            </h2>

            <p className="mb-4 text-base leading-7 text-gray-700 sm:text-lg text-justify">
              Akshar Tax Consultancy provides reliable audit
              and assurance services in Ahmedabad for
              businesses and professionals. We help maintain
              accurate financial records, review tax compliance
              and identify potential errors.
            </p>

            <p className="mb-5 text-base leading-7 text-gray-700 text-justify">
              Our team supports businesses with GST, TDS and
              income tax compliance requirements. We focus on
              professional guidance, financial accuracy and
              organised documentation.
            </p>

     <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4">
  {auditServices.map((item, index) => (
    <li
      key={index}
      className="flex items-start text-sm text-gray-700"
    >
      <FaCheck className="mr-2 mt-1 shrink-0 text-sm text-green-500" />
      <span className="whitespace-nowrap">{item}</span>
    </li>
  ))}
</ul>

            <a
              href="/contact"
              className="mt-7 inline-flex items-center justify-center rounded-md bg-[#0B2A4A] px-7 py-3 font-semibold text-white transition hover:bg-[#F5B800] hover:text-[#0A1F3A]"
            >
              Contact Our Team
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={b3}
              alt="Audit and Assurance Services in Ahmedabad"
              title="Professional Audit Services"
              loading="lazy"
              className="mx-auto h-auto w-full max-w-xl rounded-xl object-cover shadow-lg"
            />
          </motion.div>
        </div>
      </section>

      {/* ================= AUDIT PROCESS ================= */}

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="mx-auto mb-10 max-w-2xl text-center"
          >
            <span className="mb-3 inline-block font-semibold uppercase tracking-wider text-[#F5B800]">
              Our Working Approach
            </span>

            <h2 className="mb-4 text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
              Our Audit and Assurance Process
            </h2>

            <p className="leading-7 text-gray-600">
              We follow a structured audit process to review
              financial records and support business
              compliance. Our approach focuses on accuracy,
              transparency and practical guidance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {auditSteps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <div className="flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <span className="mb-3 text-3xl font-bold text-[#F5B800]">
                    {item.step}
                  </span>

                  <h3 className="mb-3 text-lg font-bold text-[#0A1F3A]">
                    {item.title}
                  </h3>

                  <p className="leading-7 text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=900&q=80"
              alt="Professional Tax Audit Consultant in Ahmedabad"
              title="Akshar Tax Consultancy"
              loading="lazy"
              className="mx-auto h-auto w-full max-w-xl rounded-xl object-cover shadow-lg"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeUp}
            className="order-1 md:order-2"
          >
            <span className="mb-3 inline-block font-semibold uppercase tracking-wider text-[#F5B800]">
              Your Trusted Financial Partner
            </span>

            <h2 className="mb-5 text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
              Why Choose Akshar Tax Consultancy for Audit Services?
            </h2>

            <p className="mb-6 leading-7 text-gray-600">
              Akshar Tax Consultancy focuses on professional
              service, confidentiality and reliable compliance
              support. We help businesses understand their
              financial responsibilities and maintain
              organised records.
            </p>

            <div className="space-y-5">
              {reasons.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0B2A4A] text-xl text-[#F5B800]">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="mb-1 text-lg font-bold text-[#0A1F3A]">
                      {item.title}
                    </h3>

                    <p className="leading-7 text-gray-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={openModal}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-6 py-3 font-bold text-[#0A1F3A] transition-all hover:bg-[#0B2A4A] hover:text-white sm:w-auto"
            >
              <IoMdDownload size={20} />
              Download Brochure
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="bg-[#0B2A4A] py-12 sm:py-16">
        <div className="mx-auto max-w-[1000px] px-4 text-center sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            Get Professional Audit and Assurance Support
          </h2>

          <p className="mx-auto mb-7 max-w-3xl leading-7 text-gray-200">
            Looking for reliable audit and assurance services
            in Ahmedabad? Contact Akshar Tax Consultancy for
            professional guidance on financial reviews, GST
            compliance and tax documentation.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-[#F5B800] px-8 py-3 font-bold text-[#0A1F3A] transition hover:bg-white"
          >
            Get In Touch
          </a>
        </div>
      </section>

      {/* ================= WHATSAPP BUTTON ================= */}

      <a
        href="https://wa.me/919067640237"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Akshar Tax Consultancy on WhatsApp"
        title="WhatsApp: +91 9067640237"
        className="fixed bottom-5 right-4 z-[9999] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      >
        <FaWhatsapp className="text-2xl sm:text-3xl" />
      </a>

      {/* ================= BROCHURE MODAL ================= */}

      {showModal &&
        createPortal(
          <div
            className={`fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto bg-black/60 p-2 backdrop-blur-sm transition-opacity duration-300 sm:p-4 ${
              animateIn ? "opacity-100" : "opacity-0"
            }`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeModal();
              }
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="brochure-modal-title"
              className={`relative my-auto flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-y-auto rounded-xl bg-white shadow-2xl transition-all duration-300 md:max-h-[90dvh] md:flex-row md:overflow-hidden ${
                animateIn
                  ? "translate-y-0 scale-100 opacity-100"
                  : "-translate-y-4 scale-95 opacity-0"
              }`}
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close inquiry form"
                className="absolute right-2 top-2 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition hover:bg-gray-100 sm:right-3 sm:top-3"
              >
                <HiX size={23} />
              </button>

              {/* Modal Image */}

              <div className="flex w-full shrink-0 items-center justify-center bg-[#002D3A] px-6 py-5 sm:px-10 md:w-[36%] md:py-8">
                <img
                  src={vector}
                  alt="Contact Akshar Tax Consultancy"
                  className="h-auto max-h-[150px] w-auto max-w-[180px] object-contain sm:max-h-[190px] sm:max-w-[220px] md:max-h-[65vh] md:max-w-full"
                />
              </div>

              {/* Inquiry Form */}

              <div className="w-full min-w-0 bg-[#FAFAFA] px-4 py-7 sm:px-7 sm:py-9 md:w-[64%] md:overflow-y-auto md:px-9 md:py-8">
                <h2
                  id="brochure-modal-title"
                  className="mb-5 pr-7 text-xl font-bold leading-snug text-[#0B2A4A] sm:text-2xl md:text-3xl"
                >
                  Request Our Audit Services Brochure
                </h2>

                <p className="mb-5 text-sm leading-6 text-gray-600">
                  Share your details and our team will contact
                  you regarding your inquiry.
                </p>

                <form
                  className="space-y-3 sm:space-y-4"
                  onSubmit={handleSubmit}
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name *"
                      aria-label="Your Name"
                      autoComplete="name"
                      required
                      className="box-border w-full rounded-sm border border-gray-200 bg-white px-4 py-3 text-base text-gray-700 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address *"
                      aria-label="Email Address"
                      autoComplete="email"
                      required
                      className="box-border w-full rounded-sm border border-gray-200 bg-white px-4 py-3 text-base text-gray-700 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                    />

                    <input
                      type="tel"
                      name="phone"
                      placeholder="Contact Number *"
                      aria-label="Contact Number"
                      autoComplete="tel"
                      inputMode="numeric"
                      maxLength={10}
                      pattern="[0-9]{10}"
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(
                          /[^0-9]/g,
                          ""
                        );
                      }}
                      required
                      className="box-border w-full rounded-sm border border-gray-200 bg-white px-4 py-3 text-base text-gray-700 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                    />

                    <input
                      type="text"
                      name="subject"
                      placeholder="Your Subject *"
                      aria-label="Your Subject"
                      required
                      className="box-border w-full rounded-sm border border-gray-200 bg-white px-4 py-3 text-base text-gray-700 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="Your Message *"
                    aria-label="Your Message"
                    rows={3}
                    required
                    className="box-border block w-full resize-y rounded-sm border border-gray-200 bg-white px-4 py-3 text-base text-gray-700 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                  />

                  {statusMessage.text && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`rounded-md p-3 text-sm font-medium ${
                        statusMessage.type === "success"
                          ? "border border-green-200 bg-green-50 text-green-800"
                          : "border border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      {statusMessage.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-[#0B2A4A] px-5 py-3.5 font-bold text-white transition-all hover:bg-[#0A1F3A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-7"
                  >
                    {isSubmitting
                      ? "SENDING..."
                      : "DOWNLOAD & SEND INQUIRY"}
                  </button>
                </form>
              </div>
            </div>
          </div>,
          document.body
        )}

      <Footer />
    </div>
  );
}

export default Audit;
