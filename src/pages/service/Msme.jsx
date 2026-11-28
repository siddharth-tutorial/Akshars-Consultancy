import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import b1 from "../../assets/b-1.jpeg";
import b5 from "../../assets/b-5.jpg";
import bgImage from "../../assets/bg1.webp";
import vector from "../../assets/popup.webp";
import Loader from "../Loader";
import { FaWhatsapp } from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { HiX } from "react-icons/hi";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const benefits = [
  {
    title: "Expert Guidance",
    description:
      "Get professional guidance for MSME subsidies, business finance and applicable government schemes.",
  },
  {
    title: "Documentation Support",
    description:
      "Receive assistance with applications, financial reports and required business documents.",
  },
  {
    title: "Business-Focused Solutions",
    description:
      "Understand suitable subsidy and financing options based on your business requirements and eligibility.",
  },
];

function Msme() {
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const openModal = () => {
    setShowModal(true);
    setStatusMessage({ type: "", text: "" });
    setTimeout(() => setAnimateIn(true), 20);
  };

  const closeModal = () => {
    setAnimateIn(false);
    setTimeout(() => {
      setShowModal(false);
      setStatusMessage({ type: "", text: "" });
    }, 300);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    const formElement = e.target;
    const formData = new FormData(formElement);

    formData.append(
      "access_key",
      "e25a4771-1394-4f98-96e0-badcdd4f8e79"
    );
    formData.append("from_name", "Akshar Tax Consultancy Website");
    formData.append(
      "subject",
      `New MSME Brochure Download Request from ${
        formData.get("name") || "Client"
      }`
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
          text: "Thank you! Your inquiry has been sent & brochure is opening...",
        });

        window.open(
          "/Akshar_Tax_Consultancy_Brochure.pdf",
          "_blank",
          "noopener,noreferrer"
        );

        setTimeout(() => {
          closeModal();
          formElement.reset();
        }, 2000);
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Failed to send inquiry. Please try again.",
        });
      }
    } catch (error) {
      console.error("Brochure inquiry form submission error:", error);
      setStatusMessage({
        type: "error",
        text: "Network error: Unable to send inquiry. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="font-sans overflow-x-hidden">
          <Header />

          {/* HERO SECTION */}
          <section
            className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[340px] sm:py-20 md:min-h-[380px] md:py-24"
            style={{ backgroundImage: `url(${bgImage})` }}
          >
            <div className="absolute inset-0 z-10 bg-[#0B2A4A]/75"></div>

            <div
              className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 20% 100%)",
              }}
            ></div>

            <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col items-center md:items-start">
                <h1 className=" font-primary text-3xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
                  MSME Subsidy & Business Finance Consultant 
                </h1>

                <nav
                  className="mt-3 flex justify-center md:justify-start"
                  aria-label="Breadcrumb"
                >
                  <ol className="flex flex-wrap items-center justify-center gap-y-1 text-sm text-white sm:text-base md:justify-start">
                    <li>
                      <a href="/" className="text-white transition hover:underline">
                        Home
                      </a>
                    </li>
                    <li className="flex items-center">
                      <span className="mx-2">&gt;</span>
                      <a
                        href="/service"
                        className="text-white transition hover:underline"
                      >
                        Services
                      </a>
                    </li>
                    <li className="flex items-center">
                      <span className="mx-2">&gt;</span>
                      <span className="font-semibold text-[#F5B800]">
                        MSME Subsidy & Finance
                      </span>
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </section>

          {/* MSME SUBSIDY ASSISTANCE */}
          <section className="bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                >
                  <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                    Government Scheme Support
                  </div>

                  <h2 className="text-xl  sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
                    MSME Subsidy Assistance for Business Growth
                  </h2>

                  <p className="mb-4 leading-relaxed text-gray-700">
                    Akshar Tax Consultancy provides professional MSME subsidy
                    assistance in Ahmedabad to help businesses understand and
                    access suitable government subsidy schemes. We guide
                    manufacturers, startups and service providers through
                    subsidy eligibility, documentation and application
                    procedures.
                  </p>

                  <p className="mb-4 leading-relaxed text-gray-700">
                    Our MSME consultancy services support businesses seeking
                    financial incentives for eligible machinery purchases,
                    infrastructure development, technology upgrades and
                    business expansion under applicable Central and Gujarat
                    Government schemes.
                  </p>

                  <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                    <li>
                      <strong>Capital Subsidy:</strong> Guidance on applicable
                      assistance for eligible machinery purchases,
                      infrastructure development and business modernization.
                    </li>
                    <li>
                      <strong>Interest Subsidy:</strong> Information about
                      eligible interest subsidy schemes that may help reduce
                      business financing costs.
                    </li>
                    <li>
                      <strong>GST-Related Incentives:</strong> Assistance in
                      understanding applicable GST-linked incentive schemes
                      and their documentation requirements.
                    </li>
                  </ul>

                  <p className="mb-4 leading-relaxed text-gray-700">
                    <strong>Our assistance includes:</strong> Scheme
                    eligibility assessment, document preparation, application
                    filing and follow-ups with the relevant government
                    departments.
                  </p>

                  

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="/contact"
                      className="inline-block rounded-lg bg-[#0B2A4A] px-6 py-3 font-medium text-white shadow transition-colors hover:bg-[#0A1F3A]"
                    >
                      Apply for MSME Subsidy
                    </a>

                    <button
                      type="button"
                      onClick={openModal}
                      className="flex items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-6 py-3 font-bold text-black transition-all hover:opacity-90"
                    >
                      <IoMdDownload size={20} />
                      Download Brochure
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <img
                    src={b1}
                    alt="MSME subsidy consultancy and government scheme assistance"
                    className="w-full max-h-[600px] rounded-xl object-cover shadow-lg"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* MSME FINANCE ASSISTANCE */}
          <section className="bg-gray-50 py-14 sm:py-16">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="order-2 md:order-1"
                >
                  <img
                    src={b5}
                    alt="Business finance and loan consultancy services"
                    className="w-full max-h-[600px] rounded-xl object-cover shadow-lg"
                  />
                </motion.div>

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="order-1 md:order-2"
                >
                  <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                    Business Funding Solutions
                  </div>

                  <h2 className="text-xl  sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#0B2A4A] mb-3 sm:mb-5 leading-snug sm:leading-tight">
                    Business Finance and Loan Consultancy Services
                  </h2>

                  <p className="mb-4 leading-relaxed text-gray-700 text-justify">
                    Akshar Tax Consultancy offers business finance consultancy
                    in Ahmedabad to support businesses with suitable funding
                    options. Whether you need working capital, machinery
                    finance or funds for business expansion, our team provides
                    guidance based on your business requirements.
                  </p>


                  <ul className="mb-6 list-disc space-y-2 pl-5 text-gray-700">
                    <li>
                      <strong>Working Capital Loans:</strong> Guidance for
                      funding daily business expenses, inventory, salaries and
                      operational requirements.
                    </li>
                    <li>
                      <strong>Term Loans:</strong> Assistance with financing
                      eligible machinery, equipment purchases, infrastructure
                      and business expansion.
                    </li>
                    <li>
                      <strong>CGTMSE Loan Guidance:</strong> Support in
                      understanding eligible collateral-free business loan
                      options under applicable CGTMSE guidelines.
                    </li>
                  </ul>

                  <p className="mb-4 leading-relaxed text-gray-700">
                    <strong>Our finance support includes:</strong> Financial
                    documentation, project reports, business projections and
                    coordination with banks or financial institutions.
                  </p>


                  <a
                    href="/contact"
                    className="inline-block rounded-lg bg-[#0B2A4A] px-6 py-3 font-medium text-white shadow transition-colors hover:bg-[#0A1F3A]"
                  >
                    Apply for Business Finance
                  </a>
                </motion.div>
              </div>
            </div>
          </section>

          {/* MSME REGISTRATION & GOVERNMENT SCHEME GUIDANCE */}
          <section className="bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="mx-auto max-w-4xl text-center"
              >
                <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                  Expert Business Consultancy
                </div>

                <h2 className="mb-5 text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
                  MSME Registration and Government Subsidy Guidance
                </h2>

                <p className="leading-relaxed text-gray-700">
                  Akshar Tax Consultancy provides MSME registration and
                  government subsidy guidance for businesses in Ahmedabad and
                  across Gujarat. We assist with Udyam Registration, scheme
                  eligibility, financial documentation and business compliance.
                  Our tax and financial consultancy services help businesses
                  understand available government support and plan their
                  financial requirements.
                </p>
              </motion.div>
            </div>
          </section>

          {/* WHY CHOOSE US */}
          <section className="bg-gray-50 py-14 sm:py-16">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="mb-10 text-center"
              >
                <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                  Why Work With Us
                </div>

                <h2 className="text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
                  Why Choose Akshar for MSME and Finance Consultancy?
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {benefits.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{ delay: index * 0.1 }}
                    className="h-full rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <h3 className="mb-3 text-xl font-bold text-[#0B2A4A]">
                      {item.title}
                    </h3>

                    <p className="leading-relaxed text-gray-700">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* FINAL CTA */}
          <section className="bg-[#0B2A4A] py-14 sm:py-16">
            
            <div className="mx-auto max-w-[1100px] px-4 text-center sm:px-6 lg:px-8">
              <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
                Grow Your Business with Expert Guidance
              </div>

              <h2 className="mb-5 text-2xl font-bold text-white sm:text-3xl">
                Need Help with MSME Subsidy or Business Finance?
              </h2>

              <p className="mx-auto mb-7 max-w-3xl leading-relaxed text-white/85">
                Connect with Akshar Tax Consultancy for MSME subsidy
                assistance, business loan consultancy and financial
                documentation support in Ahmedabad. Our team can guide you
                through applicable government schemes and business finance
                requirements.
              </p>

              <a
                href="/contact"
                className="inline-block rounded-lg bg-[#F5B800] px-7 py-3 font-semibold text-[#0B2A4A] transition hover:bg-white"
              >
                Contact Our Consultants
              </a>
            </div>
          </section>

          {/* FLOATING WHATSAPP BUTTON */}
          <a
            href="https://wa.me/919067640237"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp at +91 9067640237"
            title="WhatsApp: +91 9067640237"
            className="fixed bottom-5 right-4 z-[9999] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
          >
            <FaWhatsapp className="text-2xl sm:text-3xl" />
          </a>

          {/* BROCHURE DOWNLOAD MODAL */}
          {showModal &&
            createPortal(
              <div
                className={`fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto bg-black/60 p-2 backdrop-blur-sm transition-opacity duration-300 ease-out sm:p-4 ${
                  animateIn ? "opacity-100" : "opacity-0"
                }`}
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) closeModal();
                }}
              >
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="brochure-modal-title"
                  className={`relative my-auto flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-y-auto rounded-xl bg-white shadow-2xl transition-all duration-300 ease-out md:max-h-[90dvh] md:flex-row md:overflow-hidden ${
                    animateIn
                      ? "translate-y-0 scale-100 opacity-100"
                      : "-translate-y-4 scale-95 opacity-0"
                  }`}
                >
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close inquiry form"
                    className="absolute right-2 top-2 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition hover:bg-gray-100 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
                  >
                    <HiX size={23} />
                  </button>

                  <div className="flex w-full shrink-0 items-center justify-center bg-[#002D3A] px-6 py-5 sm:px-10 md:w-[36%] md:py-8">
                    <img
                      src={vector}
                      alt="Contact Akshar Tax Consultancy"
                      className="h-auto max-h-[150px] w-auto max-w-[180px] object-contain sm:max-h-[190px] sm:max-w-[220px] md:max-h-[65vh] md:max-w-full"
                    />
                  </div>

                  <div className="w-full min-w-0 bg-[#FAFAFA] px-4 py-7 sm:px-7 sm:py-9 md:w-[64%] md:overflow-y-auto md:px-9 md:py-8">
                    <h2
                      id="brochure-modal-title"
                      className="mb-5 pr-7 text-xl font-bold leading-snug text-[#0B2A4A] sm:mb-6 sm:text-2xl md:text-3xl"
                    >
                      Inquiry Now. Our Team Will Contact You Shortly!
                    </h2>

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
                          className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4 sm:py-3.5"
                        />

                        <input
                          type="email"
                          name="email"
                          placeholder="Email Address *"
                          aria-label="Email Address"
                          autoComplete="email"
                          required
                          className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4 sm:py-3.5"
                        />

                        <input
                          type="tel"
                          name="phone"
                          placeholder="Contact Details *"
                          aria-label="Contact Details"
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
                          className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4 sm:py-3.5"
                        />

                        <input
                          type="text"
                          name="subject"
                          placeholder="Your Subject *"
                          aria-label="Your Subject"
                          required
                          className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4 sm:py-3.5"
                        />
                      </div>

                      <textarea
                        name="message"
                        placeholder="Message *"
                        aria-label="Message"
                        rows={3}
                        required
                        className="box-border block w-full min-w-0 resize-y rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4"
                      />

                      {statusMessage?.text && (
                        <div
                          className={`flex items-center gap-2 rounded-md p-3 text-sm font-medium transition-all duration-300 ${
                            statusMessage.type === "success"
                              ? "border border-green-200 bg-green-50 text-green-800"
                              : "border border-red-200 bg-red-50 text-red-800"
                          }`}
                        >
                          <span className="text-base font-bold">
                            {statusMessage.type === "success" ? "✓" : "⚠"}
                          </span>
                          <span>{statusMessage.text}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-md bg-[#0B2A4A] px-5 py-3 font-bold text-white transition-all duration-200 hover:bg-[#0A1F3A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-7 sm:py-3.5"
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
      )}
    </>
  );
}

export default Msme;
