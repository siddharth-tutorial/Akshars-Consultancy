
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { IoMdDownload } from "react-icons/io";
import { FaChevronDown } from "react-icons/fa";
import logo from "../assets/logo.png";
import vector from "../assets/Contact-Us-Vector.webp";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  
  const [mobileCalcOpen, setMobileCalcOpen] = useState(false);

  // Form states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!showModal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showModal]);

  const openModal = () => {
    setIsOpen(false);
    setStatusMessage({ type: "", text: "" });
    setShowModal(true);
    setTimeout(() => {
      setAnimateIn(true);
    }, 20);
  };

  const closeModal = () => {
    setAnimateIn(false);
    setTimeout(() => {
      setShowModal(false);
      setStatusMessage({ type: "", text: "" });
    }, 300);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Team", path: "/team" },
    { name: "Service", path: "/service" },
    {
      name: "Calculator",
      dropdown: [
        { name: "Income Tax Calculator", path: "/calculator/incometax" },
        { name: "TDS Calculator", path: "/calculator/tds" },
        { name: "GST Calculator", path: "/calculator/gst" },
      ],
    },
    { name: "Contact", path: "/contact" },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ type: "", text: "" });

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    formData.append("access_key", "e25a4771-1394-4f98-96e0-badcdd4f8e79");
    formData.append("from_name", "Akshar Tax Consultancy Website");
    formData.append("subject", "New Brochure / Service Inquiry Received");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatusMessage({
          type: "success",
          text: "Thank you! Your inquiry has been submitted successfully.",
        });
        formElement.reset();

        setTimeout(() => {
          closeModal();
        }, 2200);
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: "Network error: Unable to submit. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* HEADER */}
      <header
        className={`relative z-50 w-full bg-white/95 backdrop-blur-md transition-all duration-300 lg:fixed lg:left-0 lg:top-0 ${
          scrolled ? "shadow-md lg:shadow-lg" : "shadow-sm lg:shadow-md"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <NavLink to="/" className="flex shrink-0 items-center">
            <img
              src={logo}
              alt="Akshar Tax Consultancy Logo"
              className="h-auto w-[150px] object-contain sm:w-[190px] md:w-[220px]"
            />
          </NavLink>

          {/* DESKTOP NAVIGATION (Hover) */}
          <nav className="hidden items-center gap-6 font-semibold lg:flex xl:gap-8">
            {navLinks.map((link) => {
              if (link.dropdown) {
                return (
                  <div key={link.name} className="group relative">
                    <div className="flex cursor-pointer items-center gap-2 py-6 text-[#0B2A4A] transition hover:text-[#D49B00]">
                      {link.name}
                      <FaChevronDown
                        size={12}
                        className="transition-transform duration-300 group-hover:rotate-180"
                      />
                    </div>

                    <div className="invisible absolute left-1/2 top-[80%] z-50 w-64 -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                      <div className="relative rounded-xl border border-gray-100 bg-white p-2 shadow-2xl">
                        <div className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-gray-100 bg-white" />
                        {link.dropdown.map((item) => (
                          <NavLink
                            key={item.name}
                            to={item.path}
                            className="group/item flex items-center justify-between rounded-lg px-4 py-3 text-gray-700 no-underline transition hover:bg-[#F5B800] hover:text-black"
                          >
                            <span>{item.name}</span>
                            <span className="opacity-0 transition group-hover/item:opacity-100">
                              →
                            </span>
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `no-underline transition-colors ${
                      isActive
                        ? "text-[#D49B00]"
                        : "text-[#0B2A4A] hover:text-[#D49B00]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              );
            })}
          </nav>

          {/* BUTTONS */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openModal}
              className="hidden items-center gap-2 rounded-full bg-[#F5B800] px-4 py-2 font-bold text-black transition hover:bg-yellow-400 sm:flex md:px-5"
            >
              <IoMdDownload size={20} />
              Brochure
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              className="rounded-md p-1.5 text-[#0B2A4A] transition hover:bg-gray-100 lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <HiX size={28} /> : <HiOutlineMenuAlt3 size={28} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`overflow-hidden bg-[#0B2A4A] transition-all duration-300 lg:hidden ${
            isOpen ? "max-h-[650px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-4 p-5 sm:p-6">
            {navLinks.map((link) => (
              <div key={link.name}>
                {!link.dropdown && (
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block text-lg font-medium text-white no-underline transition hover:text-[#F5B800]"
                  >
                    {link.name}
                  </NavLink>
                )}

                {/* MOBILE DROPDOWN (Click) */}
                {link.dropdown && (
                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileCalcOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between text-left text-lg font-bold text-[#F5B800] outline-none"
                    >
                      <span>{link.name}</span>
                      <FaChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${
                          mobileCalcOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </button>

                    {mobileCalcOpen && (
                      <div className="ml-2 mt-2 flex flex-col gap-2 border-l-2 border-[#F5B800]/40 pl-3">
                        {link.dropdown.map((item) => (
                          <NavLink
                            key={item.name}
                            to={item.path}
                            onClick={() => {
                              setIsOpen(false);
                              setMobileCalcOpen(false);
                            }}
                            className="py-1 text-base text-gray-200 no-underline transition hover:text-[#F5B800]"
                          >
                            {item.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={openModal}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-4 py-3 font-bold text-black active:scale-[0.99]"
            >
              <IoMdDownload size={20} />
              Download Brochure
            </button>
          </nav>
        </div>
      </header>

      {/* MODAL PORTAL: NON-SCROLLABLE, 50% INPUTS, LARGE VECTOR */}
      {showModal &&
        createPortal(
          <div
            className={`fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-2 sm:p-4 backdrop-blur-sm transition-opacity duration-300 ease-out ${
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
              className={`relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl transition-all duration-300 ease-out md:flex-row ${
                animateIn ? "scale-100 opacity-100" : "scale-95 opacity-0"
              }`}
            >
              {/* CLOSE BUTTON */}
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close inquiry form"
                className="absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow transition hover:bg-white active:scale-95 sm:h-9 sm:w-9"
              >
                <HiX size={20} />
              </button>

              {/* VECTOR SECTION: વેક્ટર મોટું અને પ્રોપર દેખાશે */}
              <div className="flex w-full shrink-0 flex-col items-center justify-center bg-[#002D3A] px-4 py-5 sm:py-6 md:w-[40%] md:p-6">
                <img
                  src={vector}
                  alt="Contact Akshar Tax Consultancy"
                  className="h-auto w-[180px] max-w-full object-contain sm:w-[220px] md:w-[270px]"
                />
                <p className="mt-2 text-center font-primary text-xs font-medium text-gray-300 sm:text-sm">
                  Quick Support & Expert Tax Guidance
                </p>
              </div>

              {/* FORM SECTION: Non-scrollable */}
              <div className="flex w-full flex-1 flex-col justify-center bg-[#FAFAFA] p-4 sm:p-6 md:p-7">
                <h2
                  id="brochure-modal-title"
                  className="mb-0.5 pr-6 font-primary text-lg font-bold text-[#0B2A4A] sm:text-xl md:text-2xl"
                >
                  Inquiry Now
                </h2>
                <p className="mb-3 text-xs text-gray-500 sm:text-sm">
                  Please fill the form below. Our team will contact you shortly!
                </p>

                <form className="space-y-2.5 sm:space-y-3" onSubmit={handleSubmit}>
                  {/* GRID: col-2 થી દરેક ઇનપુટ બરાબર 50% વિડ્થ લેશે */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <div className="col-span-1">
                      <input
                        type="text"
                        name="name"
                        placeholder="Your Name *"
                        aria-label="Your Name"
                        autoComplete="name"
                        required
                        className="box-border h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                      />
                    </div>

                    <div className="col-span-1">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        autoComplete="email"
                        required
                        className="box-border h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                      />
                    </div>

                    <div className="col-span-1">
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Contact Number *"
                        aria-label="Contact Number"
                        autoComplete="tel"
                        required
                        className="box-border h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                      />
                    </div>

                    <div className="col-span-1">
                      <input
                        type="text"
                        name="subject"
                        placeholder="Service Needed *"
                        aria-label="Service Needed"
                        required
                        className="box-border h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                      />
                    </div>

                    {/* MESSAGE: FULL WIDTH (100% / col-span-2) */}
                    <div className="col-span-2">
                      <textarea
                        name="message"
                        placeholder="Write your message here... *"
                        aria-label="Message"
                        rows={2}
                        required
                        className="box-border block w-full resize-none rounded-md border border-gray-300 bg-white p-2.5 text-xs sm:text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-[#0B2A4A] focus:ring-1 focus:ring-[#0B2A4A]"
                      />
                    </div>
                  </div>

                  {/* INLINE STATUS MESSAGE */}
                  {statusMessage.text && (
                    <div
                      className={`flex items-center gap-2 rounded-md p-2 text-xs font-medium transition-all ${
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

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-[#0B2A4A] py-2.5 text-xs sm:text-sm font-bold tracking-wider text-white transition hover:bg-[#0A1F3A] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "SENDING..." : "SEND INQUIRY"}
                  </button>
                </form>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Header;