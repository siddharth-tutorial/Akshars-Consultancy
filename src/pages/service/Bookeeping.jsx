import React, { useEffect, useState } from "react";
import bgImage from "../../assets/bg1.webp";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import Loader from "../Loader";

const BookKeeping = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title =
      "Bookkeeping Services in Ahmedabad | Akshar Tax Consultancy";

    const description =
      "Get professional bookkeeping services in Nikol, Ahmedabad, with accurate accounting, financial reporting and GST and TDS recordkeeping.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    const timer = setTimeout(() => setLoading(false), 1500);

    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      number: "01",
      icon: "📒",
      title: "Daily Transaction Recording",
      text: "Maintain accurate records of daily business income, expenses, purchases and sales through organized bookkeeping.",
    },
    {
      number: "02",
      icon: "🏦",
      title: "Bank Reconciliation",
      text: "Compare bank statements with accounting records to identify differences and maintain accurate financial information.",
    },
    {
      number: "03",
      icon: "📊",
      title: "Financial Reporting",
      text: "Prepare profit and loss statements, balance sheets and cash flow reports to understand your business performance.",
    },
    {
      number: "04",
      icon: "🧾",
      title: "GST & TDS Recordkeeping",
      text: "Organize GST and TDS records to support tax compliance, accurate documentation and timely return preparation.",
    },
    {
      number: "05",
      icon: "💼",
      title: "Accounts Payable & Receivable",
      text: "Track customer invoices, supplier bills, outstanding payments and receivables with systematic accounting records.",
    },
    {
      number: "06",
      icon: "📈",
      title: "Customized Accounting Reports",
      text: "Access customized financial information and accounting reports to support better planning and informed decisions.",
    },
  ];

  const benefits = [
    {
      icon: "✓",
      title: "Accurate Financial Records",
      text: "Keep business transactions organized with consistent bookkeeping and reliable financial records.",
    },
    {
      icon: "⌁",
      title: "Better Financial Clarity",
      text: "Understand income, expenses and business performance through structured accounting information.",
    },
    {
      icon: "◷",
      title: "Organized Tax Records",
      text: "Maintain important GST and TDS documents to support smoother tax preparation and compliance.",
    },
  ];

  const process = [
    {
      number: "01",
      title: "Understand Your Business",
      text: "We understand your business activities and accounting requirements.",
    },
    {
      number: "02",
      title: "Review Financial Records",
      text: "We review available invoices, transactions and financial documents.",
    },
    {
      number: "03",
      title: "Organize Bookkeeping",
      text: "Business transactions and accounting records are organized systematically.",
    },
    {
      number: "04",
      title: "Reporting & Support",
      text: "Get organized financial information and ongoing accounting assistance.",
    },
  ];

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="min-h-screen overflow-x-hidden bg-white font-secondary text-gray-700">
          <Header />

          {/* HERO SECTION */}
          <section
            className="relative flex min-h-[320px] items-center overflow-hidden bg-cover bg-center py-20 sm:min-h-[360px] md:min-h-[420px]"
            style={{ backgroundImage: `url(${bgImage})` }}
          >
            <div className="absolute inset-0 bg-[#071D35]/85"></div>

            <div
              className="absolute right-0 top-0 hidden h-full w-2/5 bg-[#0B2A4A]/70 md:block"
              style={{
                clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0 100%)",
              }}
            ></div>

            <div className="relative z-10 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
            

                <h1 className="font-primary text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                  Bookkeeping Services 
                </h1>


                <nav className="mt-6" aria-label="Breadcrumb">
                  <ol className="flex flex-wrap items-center gap-2 text-sm text-white/80">
                    <li>
                      <a href="/" className="transition hover:text-[#F5B800]">
                        Home
                      </a>
                    </li>
                    <li className="text-[#F5B800]">&gt;</li>
                    <li>
                      <a
                        href="/service"
                        className="transition hover:text-[#F5B800]"
                      >
                        Services
                      </a>
                    </li>
                    <li className="text-[#F5B800]">&gt;</li>
                    <li className="font-semibold text-[#F5B800]">
                      Bookkeeping
                    </li>
                  </ol>
                </nav>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#F5B800] via-[#F5B800]/50 to-transparent"></div>
          </section>

          {/* INTRODUCTION SECTION */}
          <section className="bg-white py-14 sm:py-16 lg:py-20">
            <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[2px] text-[#C28D00] sm:text-sm">
                  Accounting & Financial Management
                </span>

                <h2 className="mt-3 font-primary text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl lg:text-4xl">
                  Professional Bookkeeping and Accounting Services
                </h2>

                <div className="mt-5 h-1 w-16 rounded-full bg-[#F5B800]"></div>

                <p className="mt-6 text-sm leading-7 text-gray-600 sm:text-base text-justify">
                  Accurate bookkeeping is essential for managing business
                  finances and maintaining reliable financial records. Akshar
                  Tax Consultancy provides professional bookkeeping services
                  in Ahmedabad to help businesses organize daily transactions,
                  track expenses and maintain updated accounts.
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base text-justify">
                  Our accounting support includes bank reconciliation,
                  financial reporting, GST and TDS recordkeeping, and accounts
                  management. As a tax consultancy in Nikol, Ahmedabad, we help
                  businesses maintain organized financial information for
                  better planning and tax preparation.
                </p>

                <a
                  href="/contact"
                  className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0B2A4A] px-7 py-3 text-sm font-bold text-white shadow-md transition duration-300 hover:bg-[#F5B800] hover:text-[#0B2A4A]"
                >
                  Discuss Your Requirements
                  <span className="ml-3 text-lg">→</span>
                </a>
              </div>

              {/* INTRO HIGHLIGHT CARD */}
              <div className="relative">
                <div className="absolute -right-3 -top-3 h-24 w-24 rounded-tr-3xl border-r-4 border-t-4 border-[#F5B800] sm:-right-4 sm:-top-4"></div>

                <div className="relative rounded-2xl bg-[#0B2A4A] p-7 text-white shadow-xl sm:p-10">
                  <span className="text-xs font-bold uppercase tracking-[2px] text-[#F5B800]">
                    Our Accounting Approach
                  </span>

                  <h3 className="mt-4 font-primary text-2xl font-bold leading-snug sm:text-3xl">
                    Keep Your Business Accounts Organized
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-300">
                    Build a clear picture of your business finances with
                    systematic transaction recording, organized documents
                    and meaningful financial reports.
                  </p>

                  <div className="mt-8 space-y-4">
                    {[
                      "Systematic transaction records",
                      "Organized financial documentation",
                      "GST and TDS recordkeeping support",
                      "Clear accounting information",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5B800] text-xs font-bold text-[#0B2A4A]">
                          ✓
                        </span>
                        <span className="text-sm leading-6 text-gray-100">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-white/20 pt-6">
                    <p className="text-sm font-semibold text-[#F5B800]">
                      Akshar Tax Consultancy
                    </p>
                    <p className="mt-1 text-xs text-gray-300">
                      Accounting and Tax Consultancy Support
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-3xl border-b-4 border-l-4 border-[#F5B800] sm:-bottom-4 sm:-left-4"></div>
              </div>
            </div>
          </section>

          {/* BENEFITS SECTION */}
          <section className="bg-[#F4F7FA] py-14 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                <span className="text-xs font-bold uppercase tracking-[2px] text-[#C28D00] sm:text-sm">
                  Why Good Bookkeeping Matters
                </span>

                <h2 className="mt-3 font-primary text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl md:text-4xl">
                  Strong Financial Records for Better Business Management
                </h2>

                <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                  Professional bookkeeping helps businesses maintain financial
                  clarity, organized records and better control over accounting
                  activities.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
                {benefits.map((item, index) => (
                  <div
                    key={index}
                    className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#F5B800] hover:shadow-lg sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2A4A] text-2xl font-bold text-[#F5B800] transition group-hover:bg-[#F5B800] group-hover:text-[#0B2A4A]">
                      {item.icon}
                    </div>

                    <h3 className="mt-5 font-primary text-base font-bold leading-snug text-[#0B2A4A] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SERVICES SECTION */}
          <section className="bg-white py-14 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="mb-10 flex flex-col justify-between gap-5 md:mb-12 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-[2px] text-[#C28D00] sm:text-sm">
                    Our Services
                  </span>

                  <h2 className="mt-3 font-primary text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl md:text-4xl">
                    Complete Bookkeeping Services for Businesses
                  </h2>

                  <div className="mt-4 h-1 w-16 rounded-full bg-[#F5B800]"></div>
                </div>

                <p className="max-w-md text-sm leading-7 text-gray-600 sm:text-base">
                  Explore our accounting and bookkeeping solutions designed
                  to support organized business financial management.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {services.map((service) => (
                  <div
                    key={service.number}
                    className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B800] hover:shadow-xl sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF3F8] text-2xl transition duration-300 group-hover:bg-[#0B2A4A]">
                        <span className="transition group-hover:scale-110">
                          {service.icon}
                        </span>
                      </div>

                      <span className="font-primary text-sm font-bold tracking-wider text-gray-300 transition group-hover:text-[#C28D00]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-primary text-base font-bold leading-snug text-[#0B2A4A] sm:text-lg">
                      {service.title}
                    </h3>

                    <p className="mt-3 flex-grow text-sm leading-7 text-gray-600">
                      {service.text}
                    </p>

                    <div className="mt-5 h-1 w-10 rounded-full bg-[#F5B800] transition-all duration-300 group-hover:w-20"></div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PROCESS SECTION */}
          <section className="bg-[#F4F7FA] py-14 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
              <div className="mx-auto mb-12 max-w-3xl text-center">
                <span className="text-xs font-bold uppercase tracking-[2px] text-[#C28D00] sm:text-sm">
                  How We Work
                </span>

                <h2 className="mt-3 font-primary text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl md:text-4xl">
                  Our Bookkeeping Process
                </h2>

                <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                  A structured approach to maintaining clear and organized
                  business accounting records.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {process.map((item, index) => (
                  <div
                    key={item.number}
                    className="relative rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                  >
                    <span className="font-primary text-3xl font-bold text-[#F5B800]">
                      {item.number}
                    </span>

                    <h3 className="mt-4 font-primary text-base font-bold leading-snug text-[#0B2A4A] sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {item.text}
                    </p>

                    {index !== process.length - 1 && (
                      <div className="absolute -right-4 top-10 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white text-[#C28D00] lg:flex">
                        →
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
          {/* CTA SECTION */}
          <section className="relative overflow-hidden bg-[#0B2A4A] py-14 sm:py-16 lg:py-20">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5"></div>
            <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#F5B800]/10"></div>

            <div className="relative z-10 mx-auto max-w-[1000px] px-4 text-center sm:px-6 lg:px-8">
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#F5B800] sm:text-sm">
                Akshar Tax Consultancy
              </span>

              <h2 className="mt-4 font-primary text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
                Need Professional Bookkeeping Services in Ahmedabad?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
                Keep your business accounts organized with professional
                bookkeeping and accounting support. Contact Akshar Tax
                Consultancy in Nikol, Ahmedabad, to discuss your financial
                recordkeeping requirements.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#F5B800] px-8 py-3 text-sm font-bold text-[#0B2A4A] shadow-md transition duration-300 hover:bg-white"
                >
                  Contact Our Team
                  <span className="ml-2 text-lg">→</span>
                </a>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      )}
    </>
  );
};

export default BookKeeping;
