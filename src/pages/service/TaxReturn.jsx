import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useInView } from "framer-motion";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import b4 from "../../assets/b-4.jpg";
import b5 from "../../assets/1b.png";
import b6 from "../../assets/2b.png";
import bgImage from "../../assets/bg1.webp";
import vector from "../../assets/popup.webp";
import Loader from "../Loader";
import { FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { HiX } from "react-icons/hi";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const seoData = {
  title:
    "Tax Return & GST Consultant in Nikol, Ahmedabad | Akshar",
  description:
    "Akshar Tax Consultancy offers income tax return filing, GST registration, GST returns and TDS services for individuals and businesses in Ahmedabad.",
  canonical:
    "https://akshartaxconsultancy.com/service/taxreturn",
};

const processSteps = [
  {
    title: "Initial Consultation",
    description:
      "We understand your financial requirements and identify the appropriate tax services.",
  },
  {
    title: "Document Collection",
    description:
      "We collect income, investment and deduction documents required for tax filing.",
  },
  {
    title: "Tax Computation",
    description:
      "We review financial details and calculate applicable tax obligations and deductions.",
  },
  {
    title: "Draft Return Review",
    description:
      "We prepare the draft return and review the details before final submission.",
  },
  {
    title: "Final Return Filing",
    description:
      "We complete the applicable return filing process and share the acknowledgement.",
  },
  {
    title: "Post-Filing Assistance",
    description:
      "We provide guidance regarding applicable compliance and post-filing requirements.",
  },
];

const faqs = [
  {
    question: "What services does Akshar Tax Consultancy provide?",
    answer:
      "Akshar Tax Consultancy provides income tax return filing, GST registration, GST return filing, TDS return filing, tax planning and related compliance assistance for individuals and businesses.",
  },
  {
    question: "Can you help with income tax return filing?",
    answer:
      "Yes. We assist salaried individuals, professionals and businesses with income tax return preparation, applicable deductions, tax computation and return filing.",
  },
  {
    question: "Do you provide GST registration and return filing?",
    answer:
      "Yes. Our GST services include GST registration assistance, GSTR-1, GSTR-3B, input tax credit reconciliation and applicable GST compliance support.",
  },
  {
    question: "Can I get tax consultancy services in Nikol, Ahmedabad?",
    answer:
      "Yes. Akshar Tax Consultancy provides tax consultancy assistance for individuals and businesses in Nikol and other areas of Ahmedabad, subject to service requirements.",
  },
  {
    question: "Do you provide TDS return filing services?",
    answer:
      "Yes. We assist with TDS computation, quarterly return filing, Form 16 and Form 16A preparation, corrections and related compliance requirements.",
  },
];

const AnimatedSection = ({ children, className = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-50px",
  });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TaxReturn = () => {
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({
    type: "",
    text: "",
  });

  // SEO: Page title, meta description, canonical and schema
  useEffect(() => {
    document.title = seoData.title;

    const updateMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    updateMeta(
      "name",
      "description",
      seoData.description
    );

    updateMeta(
      "name",
      "robots",
      "index, follow, max-image-preview:large"
    );

    updateMeta(
      "property",
      "og:title",
      seoData.title
    );

    updateMeta(
      "property",
      "og:description",
      seoData.description
    );

    updateMeta(
      "property",
      "og:type",
      "website"
    );

    updateMeta(
      "property",
      "og:url",
      seoData.canonical
    );

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", seoData.canonical);

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "@id": `${seoData.canonical}#service`,
          "name": "Income Tax Return and GST Consultancy Services",
          "serviceType": [
            "Income Tax Return Filing",
            "GST Registration",
            "GST Return Filing",
            "TDS Return Filing",
            "Tax Consultancy"
          ],
          "description": seoData.description,
          "url": seoData.canonical,
          "provider": {
            "@type": "Organization",
            "name": "Akshar Tax Consultancy",
            "url": "https://akshartaxconsultancy.com/"
          },
          "areaServed": [
            {
              "@type": "City",
              "name": "Ahmedabad"
            },
            {
              "@type": "Place",
              "name": "Nikol, Ahmedabad"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${seoData.canonical}#breadcrumb`,
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://akshartaxconsultancy.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://akshartaxconsultancy.com/service"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Tax Return Services",
              "item": seoData.canonical
            }
          ]
        }
      ]
    };

    let schemaScript = document.getElementById(
      "tax-return-schema"
    );

    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.id = "tax-return-schema";
      schemaScript.type = "application/ld+json";
      document.head.appendChild(schemaScript);
    }

    schemaScript.textContent = JSON.stringify(structuredData);

    return () => {
      document.getElementById("tax-return-schema")?.remove();
    };
  }, []);

  // Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Modal Open
  const openModal = () => {
    setShowModal(true);
    setStatusMessage({ type: "", text: "" });

    setTimeout(() => {
      setAnimateIn(true);
    }, 20);
  };

  // Modal Close
  const closeModal = () => {
    setAnimateIn(false);

    setTimeout(() => {
      setShowModal(false);
      setStatusMessage({ type: "", text: "" });
    }, 300);
  };

  // Form Submission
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

    formData.append(
      "from_name",
      "Akshar Tax Consultancy Website"
    );

    formData.append(
      "subject",
      `New Brochure Download Request from ${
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
          text: "Thank you! Your inquiry has been sent. Your brochure is opening.",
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
          text:
            data.message ||
            "Unable to send your inquiry. Please try again.",
        });
      }
    } catch (error) {
      console.error(
        "Brochure inquiry submission error:",
        error
      );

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
    <div className="overflow-x-hidden font-sans">
      <Header />

      {/* HERO SECTION */}
      <section
        className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[340px] sm:py-20 md:min-h-[380px] md:py-24"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="absolute inset-0 z-10 bg-[#0B2A4A]/75" />

        <div
          className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 20% 100%)",
          }}
        />

        <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-center font-primary text-4xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl md:text-left">
              Tax Return Services
            </h1>

            <nav
              className="mt-3 flex justify-center md:justify-start"
              aria-label="Breadcrumb"
            >
              <ol className="flex flex-wrap items-center justify-center gap-y-1 text-sm text-white sm:text-base md:justify-start">
                <li>
                  <a
                    href="/"
                    className="transition hover:underline"
                  >
                    Home
                  </a>
                </li>

                <li className="flex items-center">
                  <span className="mx-2">&gt;</span>
                  <a
                    href="/service"
                    className="transition hover:underline"
                  >
                    Services
                  </a>
                </li>

                <li className="flex items-center">
                  <span className="mx-2">&gt;</span>
                  <span className="font-semibold text-[#F5B800]">
                    Tax Return Services
                  </span>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* INCOME TAX SECTION */}
      <section className="bg-gray-50 py-10 sm:py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">

              <div>
                <h2 className="mb-4 text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
                  Income Tax Consultant in Nikol, Ahmedabad
                </h2>

                <p className="text-base leading-7 text-gray-700 sm:text-lg">
                  At Akshar Tax Consultancy, we provide
                  professional income tax return filing and
                  tax planning services for individuals,
                  salaried employees, professionals and
                  businesses. As a tax consultancy serving
                  Nikol and Ahmedabad, we assist with income
                  tax computation, eligible deductions,
                  return preparation and filing requirements.
                  Our goal is to make tax compliance easier
                  through accurate documentation and
                  personalized guidance.
                </p>

                <h3 className="mb-3 mt-6 text-xl font-bold text-gray-900">
                  Our Income Tax Services
                </h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                  {[
                    "ITR Filing for Salaried Individuals",
                    "Capital Gains Computation and Filing",
                    "Income from Multiple Sources",
                    "Tax Planning and Deduction Assistance",
                    "Late Filing and Revised Returns",
                    "Income Tax Notice Assistance",
                  ].map((item) => (
                    <li
                      key={item}
                      className="border-b border-gray-200 py-3"
                    >
                      <FaCheckCircle className="mr-2 inline text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={openModal}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-6 py-3 font-bold text-black transition hover:opacity-90 sm:w-auto"
                >
                  <IoMdDownload size={20} />
                  Download Brochure
                </button>
              </div>

              <div className="text-center">
                <img
                  src={b4}
                  alt="Income tax return filing and tax consultancy services"
                  className="mx-auto w-full max-w-md rounded-lg object-cover shadow-lg"
                  loading="lazy"
                />
              </div>

            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* GST SECTION */}
      <section className="bg-white py-10 sm:py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">

              <div className="order-2 text-center md:order-1">
                <img
                  src={b6}
                  alt="GST registration and GST return filing services"
                  className="mx-auto w-full max-w-md rounded-lg object-cover shadow-lg"
                  loading="lazy"
                />
              </div>

              <div className="order-1 md:order-2">
                <h2 className="mb-4 text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
                  GST Consultant in Nikol, Ahmedabad
                </h2>

                <p className="text-base leading-7 text-gray-700 sm:text-lg">
                  Managing GST compliance is essential for
                  businesses of every size. Akshar Tax
                  Consultancy offers GST consultancy and
                  filing assistance for traders, startups,
                  professionals and businesses in Ahmedabad.
                  Our GST consultant assists with registration,
                  GST return filing, input tax credit
                  reconciliation and applicable compliance
                  requirements. We focus on accurate records
                  and timely filing to help businesses manage
                  their GST responsibilities.
                </p>

                <h3 className="mb-3 mt-6 text-xl font-bold text-gray-900">
                  Our GST Solutions
                </h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                  {[
                    "GST Registration Assistance",
                    "GSTR-1 and GSTR-3B Filing",
                    "Input Tax Credit Reconciliation",
                    "Monthly and Quarterly GST Returns",
                    "GST Compliance Assistance",
                    "GST Notice Handling",
                  ].map((item) => (
                    <li
                      key={item}
                      className="border-b border-gray-200 py-3"
                    >
                      <FaCheckCircle className="mr-2 inline text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* TDS SECTION */}
      <section className="bg-gray-50 py-10 sm:py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">

              <div>
                <h2 className="mb-4 text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
                  TDS Return Filing and Tax Compliance Services
                </h2>

                <p className="text-base leading-7 text-gray-700 sm:text-lg">
                  Accurate TDS calculation and timely return
                  filing help businesses maintain their tax
                  compliance. Akshar Tax Consultancy provides
                  TDS return filing assistance for businesses,
                  employers and professionals in Ahmedabad.
                  Our tax consultancy services cover TDS
                  computation, quarterly e-filing, Form 16
                  preparation, PAN verification and correction
                  support. We help clients maintain proper
                  documentation and manage applicable TDS
                  requirements.
                </p>

                <h3 className="mb-3 mt-6 text-xl font-bold text-gray-900">
                  Our TDS Services
                </h3>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
                  {[
                    "TDS Computation",
                    "Quarterly TDS Return Filing",
                    "Form 16 and Form 16A Preparation",
                    "PAN Verification",
                    "TDS Corrections and Defaults",
                    "TDS Compliance Support",
                  ].map((item) => (
                    <li
                      key={item}
                      className="border-b border-gray-200 py-3"
                    >
                      <FaCheckCircle className="mr-2 inline text-green-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="text-center">
                <img
                  src={b5}
                  alt="TDS return filing and tax compliance assistance"
                  className="mx-auto w-full max-w-md rounded-lg object-cover shadow-lg"
                  loading="lazy"
                />
              </div>

            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* TAX FILING PROCESS */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="mb-4 text-center text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
              Our Tax Filing Process
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-center leading-7 text-gray-600">
              Our structured tax filing process focuses on
              accurate information, clear communication and
              timely completion of applicable tax requirements.
            </p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  className="flex h-full flex-col items-center rounded-lg border border-gray-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaCheckCircle
                    className="mb-4 text-green-500"
                    size={32}
                  />

                  <span className="mb-2 text-sm font-bold text-[#F5B800]">
                    STEP {index + 1}
                  </span>

                  <h3 className="mb-2 text-lg font-bold text-gray-800">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-600">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="mb-5 text-center text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
              Why Choose Akshar Tax Consultancy?
            </h2>

            <p className="mx-auto mb-9 max-w-3xl text-center leading-7 text-gray-600">
              Choosing the right tax consultancy makes
              financial compliance easier. Akshar Tax
              Consultancy provides personalized income tax,
              GST and TDS assistance for individuals and
              businesses in Nikol and Ahmedabad. We focus
              on accurate documentation, transparent
              communication and dependable tax support.
            </p>

            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
              <ul className="space-y-4 text-base text-gray-700 sm:text-lg">
                {[
                  "Personalized Tax Guidance",
                  "Transparent Fee Structure",
                  "Timely Filing Assistance",
                  "Income Tax and GST Support",
                ].map((item) => (
                  <li key={item}>
                    <FaCheckCircle className="mr-2 inline text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <ul className="space-y-4 text-base text-gray-700 sm:text-lg">
                {[
                  "Tax Notice Assistance",
                  "Confidential Client Information",
                  "Online and In-Person Support",
                  "Support for Businesses and Professionals",
                ].map((item) => (
                  <li key={item}>
                    <FaCheckCircle className="mr-2 inline text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* LOCAL SEO SECTION */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="mb-5 text-center text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
              Your Tax Consultancy Partner in Nikol, Ahmedabad
            </h2>

            <p className="mb-4 text-base leading-7 text-gray-700 sm:text-lg">
              Looking for reliable tax consultancy in Nikol,
              Ahmedabad? Akshar Tax Consultancy offers
              professional assistance with income tax return
              filing, GST registration, GST returns, TDS
              compliance and tax planning. We support
              individuals, salaried employees, professionals
              and businesses with their applicable tax
              requirements.
            </p>

            <p className="mb-4 text-base leading-7 text-gray-700 sm:text-lg">
              Whether you need an income tax consultant in
              Ahmedabad or a GST consultant in Nikol, our
              team can assist you with documentation,
              return preparation and tax compliance.
              We aim to make the filing process clear,
              organized and convenient for our clients.
            </p>

            <p className="text-base leading-7 text-gray-700 sm:text-lg">
              Contact Akshar Tax Consultancy to discuss
              your tax requirements and get guidance on
              the services suitable for your individual
              or business needs.
            </p>

            <div className="mt-7 text-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#0B2A4A] px-7 py-3 font-bold text-white transition hover:bg-[#0A1F3A]"
              >
                Contact Our Team
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="bg-gray-50 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="mb-8 text-center text-2xl font-bold text-[#0B2A4A] sm:text-3xl">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group rounded-lg border border-gray-200 bg-white p-5"
                >
                  <summary className="cursor-pointer list-none pr-5 text-base font-bold leading-7 text-gray-800 marker:hidden">
                    <span className="mr-2 text-[#F5B800]">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {faq.question}
                    <span className="float-right text-xl text-[#0B2A4A] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-7 text-gray-600 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919067640237"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Akshar Tax Consultancy on WhatsApp"
        title="WhatsApp: +91 9067640237"
        className="fixed bottom-5 right-4 z-[9999] flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      >
        <FaWhatsapp className="text-2xl sm:text-3xl" />
      </a>

      {/* BROCHURE MODAL */}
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
                className="absolute right-2 top-2 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-700 shadow-md hover:bg-gray-100 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
              >
                <HiX size={23} />
              </button>

              <div className="flex w-full shrink-0 items-center justify-center bg-[#002D3A] px-6 py-5 sm:px-10 md:w-[36%] md:py-8">
                <img
                  src={vector}
                  alt="Akshar Tax Consultancy brochure inquiry"
                  className="h-auto max-h-[150px] w-auto max-w-[180px] object-contain sm:max-h-[190px] sm:max-w-[220px] md:max-h-[65vh] md:max-w-full"
                />
              </div>

              <div className="w-full min-w-0 bg-[#FAFAFA] px-4 py-7 sm:px-7 sm:py-9 md:w-[64%] md:overflow-y-auto md:px-9 md:py-8">
                <h2
                  id="brochure-modal-title"
                  className="mb-5 pr-7 text-xl font-bold leading-snug text-[#0B2A4A] sm:text-2xl md:text-3xl"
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
                      className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4"
                    />

                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address *"
                      aria-label="Email Address"
                      autoComplete="email"
                      required
                      className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4"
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
                      className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4"
                    />

                    <input
                      type="text"
                      name="subject"
                      placeholder="Your Subject *"
                      aria-label="Your Subject"
                      required
                      className="box-border w-full min-w-0 rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4"
                    />
                  </div>

                  <textarea
                    name="message"
                    placeholder="Message *"
                    aria-label="Message"
                    rows={3}
                    required
                    className="box-border block w-full min-w-0 resize-y rounded-sm border border-gray-200 bg-white px-3 py-3 text-base text-gray-700 shadow-sm outline-none focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A] sm:px-4"
                  />

                  {statusMessage.text && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`flex items-center gap-2 rounded-md p-3 text-sm font-medium ${
                        statusMessage.type === "success"
                          ? "border border-green-200 bg-green-50 text-green-800"
                          : "border border-red-200 bg-red-50 text-red-800"
                      }`}
                    >
                      <span className="font-bold">
                        {statusMessage.type === "success" ? "✓" : "⚠"}
                      </span>
                      <span>{statusMessage.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-[#0B2A4A] px-5 py-3 font-bold text-white transition hover:bg-[#0A1F3A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-7 sm:py-3.5"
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
};

export default TaxReturn;
