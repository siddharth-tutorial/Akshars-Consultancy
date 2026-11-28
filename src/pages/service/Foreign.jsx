import React, { useEffect, useState } from "react";
import Footer from "../../component/Footer";
import Header from "../../component/Header";
import bgImage from "../../assets/bg1.webp";
import Loader from "../Loader";

const ForeignAccountingDetailed = () => {
  const [loading, setLoading] = useState(true);

  // SEO Metadata
  useEffect(() => {
    const previousTitle = document.title;

    const description =
      "Get foreign accounting services in Nikol, Ahmedabad, for foreign income reporting, DTAA support and international tax compliance.";

    document.title =
      "Foreign Accounting Services in Ahmedabad | Akshar Tax";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    const createdMeta = !metaDescription;

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    const previousDescription =
      metaDescription.getAttribute("content");

    metaDescription.setAttribute("content", description);

    return () => {
      document.title = previousTitle;

      if (createdMeta) {
        metaDescription.remove();
      } else if (previousDescription !== null) {
        metaDescription.setAttribute(
          "content",
          previousDescription
        );
      }
    };
  }, []);

  // Page Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      number: "01",
      title: "Foreign Income Reporting",
      description:
        "We assist with reporting foreign income, including overseas salary, business income, dividends, interest and capital gains. Our support helps organise financial details for applicable Indian income tax return disclosures.",
      icon: (
        <>
          <path
            d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ),
    },
    {
      number: "02",
      title: "Foreign Tax Credit and DTAA",
      description:
        "Get assistance with eligible Foreign Tax Credit claims under applicable Double Taxation Avoidance Agreements. We help review foreign tax payments and understand relevant Indian tax credit requirements.",
      icon: (
        <>
          <path
            d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M8.5 12l2.3 2.3 4.7-4.7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      ),
    },
    {
      number: "03",
      title: "Foreign Asset Disclosure",
      description:
        "We assist with reporting applicable foreign assets, overseas bank accounts and investment details in income tax returns. Our support helps maintain organised financial records and accurate disclosures.",
      icon: (
        <>
          <rect
            x="3"
            y="5"
            width="18"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
          />
          <path
            d="M3 10h18M7 15h4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      ),
    },
    {
      number: "04",
      title: "Foreign Currency Accounting",
      description:
        "Our foreign currency accounting support includes exchange rate calculations, transaction records and accounting adjustments to help maintain organised financial information.",
      icon: (
        <>
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
          />
          <path
            d="M12 7v10M15 9.5c0-1.1-1.2-2-3-2s-3 .9-3 2 1.2 2 3 2 3 .9 3 2-1.2 2-3 2-3-.9-3-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </>
      ),
    },
  ];

  const benefits = [
    "Foreign income reporting assistance",
    "International tax compliance support",
    "Foreign asset disclosure guidance",
    "DTAA and tax credit assistance",
    "Organised financial documentation",
    "Personalised accounting support",
  ];

  const process = [
    {
      title: "Initial Consultation",
      description:
        "Understand your foreign income, overseas assets and accounting requirements.",
    },
    {
      title: "Document Review",
      description:
        "Review relevant financial records, foreign income details and supporting documents.",
    },
    {
      title: "Accounting and Tax Review",
      description:
        "Organise financial information and review applicable tax reporting requirements.",
    },
    {
      title: "Reporting Assistance",
      description:
        "Support the preparation of relevant disclosures and compliance documentation.",
    },
  ];

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-sans">
      <Header />

      {/* ================= HERO SECTION ================= */}
      <section
        className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[340px] sm:py-20 md:min-h-[380px] md:py-24"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="absolute inset-0 z-10 bg-[#0B2A4A]/80"></div>

        <div
          className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 20% 100%)",
          }}
        ></div>

        <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
           

            <h1 className="max-w-4xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Foreign Accounting Services 
            </h1>

            {/* Breadcrumb */}
            <nav
              className="mt-5"
              aria-label="Breadcrumb"
            >
              <ol className="flex flex-wrap items-center justify-center gap-y-2 text-sm text-white md:justify-start">
                <li>
                  <a
                    href="/"
                    className="transition hover:text-[#F5B800]"
                  >
                    Home
                  </a>
                </li>

                <li className="flex items-center">
                  <span className="mx-2">&gt;</span>
                  <a
                    href="/service"
                    className="transition hover:text-[#F5B800]"
                  >
                    Services
                  </a>
                </li>

                <li className="flex items-center">
                  <span className="mx-2">&gt;</span>
                  <span className="font-semibold text-[#F5B800]">
                    Foreign Accounting
                  </span>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <main>
        {/* ================= INTRODUCTION ================= */}
        <section className="bg-white py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#0B2A4A]">
                Akshar Tax Consultancy
              </span>

              <h2 className="mb-5 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl">
                Professional Foreign Accounting and Tax Consultancy
              </h2>

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                Akshar Tax Consultancy provides professional foreign
                accounting services in Nikol, Ahmedabad, for
                individuals and businesses managing international
                financial matters. We assist with foreign income
                reporting, foreign asset disclosures, Foreign Tax
                Credit and DTAA compliance. Our team helps simplify
                cross-border accounting and tax reporting requirements.
              </p>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <section className="bg-gray-50 py-12 sm:py-14 md:py-16">
          <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-8 px-4 sm:px-6 md:gap-12 lg:grid-cols-2 lg:px-8">

            {/* Image */}
            <div className="relative">
              <div className="overflow-hidden rounded-xl">
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85"
                  alt="Foreign accounting and international tax consultancy services"
                  className="h-[260px] w-full object-cover sm:h-[350px] lg:h-[430px]"
                  loading="lazy"
                />
              </div>

              <div className="absolute -bottom-4 right-4 hidden rounded-lg bg-[#0B2A4A] px-6 py-4 text-white shadow-lg sm:block md:right-8">
                <p className="text-sm font-medium text-gray-200">
                  Accounting and Tax
                </p>
                <p className="text-lg font-bold">
                  Professional Support
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="pt-2 lg:pl-4">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#0B2A4A]">
                Our Expertise
              </span>

              <h2 className="mb-5 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                Reliable Foreign Accounting and International Tax Services
              </h2>

              <p className="mb-4 text-sm leading-7 text-gray-600 sm:text-base">
                Managing foreign income, overseas assets and
                international tax obligations can be complex. Our
                foreign accounting services in Ahmedabad help
                individuals and businesses organise financial
                information and understand applicable Indian tax
                requirements.
              </p>

              <p className="mb-6 text-sm leading-7 text-gray-600 sm:text-base">
                Whether you earn income abroad, hold foreign
                investments or manage international transactions,
                Akshar Tax Consultancy offers professional assistance
                with accounting, tax reporting and compliance.
              </p>

              <div className="grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
                {benefits.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start text-sm text-gray-700"
                  >
                    <svg
                      className="mr-2 mt-1 h-4 w-4 shrink-0 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 011.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="/contact"
                className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#F5B800] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#e5a900]"
              >
                Discuss Your Requirements
              </a>
            </div>
          </div>
        </section>

        {/* ================= SERVICES SECTION ================= */}
        <section className="bg-white py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#0B2A4A]">
                What We Offer
              </span>

              <h2 className="mb-4 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl">
                Our Foreign Accounting Services in Ahmedabad
              </h2>

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                We provide foreign accounting and international tax
                support to help clients manage cross-border financial
                reporting and applicable compliance requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <div
                  key={service.number}
                  className="group flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0B2A4A]/20 hover:shadow-lg"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B2A4A]/10 text-[#0B2A4A] transition group-hover:bg-[#0B2A4A] group-hover:text-white">
                      <svg
                        className="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        {service.icon}
                      </svg>
                    </div>

                    <span className="text-sm font-bold text-gray-300">
                      {service.number}
                    </span>
                  </div>

                <h3 className="mb-3 text-base font-bold leading-snug text-gray-900">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= INTERNATIONAL TAX SECTION ================= */}
        <section className="bg-gray-50 py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-14">

              <div>
                <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#0B2A4A]">
                  International Tax Support
                </span>

                <h2 className="mb-5 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                  International Tax Consultancy for Foreign Income and Assets
                </h2>

                <p className="mb-4 text-sm leading-7 text-gray-600 sm:text-base">
                  Individuals with overseas income or foreign
                  investments may have specific Indian income tax
                  reporting and disclosure requirements. Understanding
                  these requirements is important for maintaining
                  accurate financial records.
                </p>

                <p className="text-sm leading-7 text-gray-600 sm:text-base">
                  Our international tax consultancy support helps
                  clients review foreign income, overseas assets and
                  applicable tax reporting requirements. We provide
                  assistance based on the relevant financial details
                  and applicable regulations.
                </p>
              </div>

              <div className="rounded-xl bg-[#0B2A4A] p-6 text-white sm:p-8">
                <h3 className="mb-5 text-xl font-bold sm:text-2xl">
                  Foreign Accounting Support Includes
                </h3>

                <ul className="space-y-4">
                  {[
                    "Foreign income and investment reporting",
                    "Foreign Tax Credit and DTAA assistance",
                    "Overseas bank account disclosures",
                    "Foreign asset reporting support",
                    "Foreign currency transaction records",
                    "International tax documentation",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start text-sm leading-6 text-gray-100 sm:text-base"
                    >
                      <svg
                        className="mr-3 mt-1 h-4 w-4 shrink-0 text-[#F5B800]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 011.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROCESS SECTION ================= */}
        <section className="bg-white py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#0B2A4A]">
                Our Work Process
              </span>

              <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                Our Foreign Accounting Support Process
              </h2>

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                We follow an organised approach to understand your
                financial requirements and provide relevant accounting
                and tax reporting assistance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-6"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B2A4A] text-sm font-bold text-white">
                    {index + 1}
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US ================= */}
        <section className="bg-gray-50 py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#0B2A4A]">
                Why Choose Us
              </span>

              <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                Why Choose Akshar Tax Consultancy?
              </h2>

              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                Akshar Tax Consultancy focuses on professional
                accounting assistance, organised documentation and
                personalised tax support for individuals and
                businesses managing international financial matters.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "International Tax Support",
                  text: "Assistance with foreign income, overseas assets and applicable international tax reporting.",
                },
                {
                  title: "Personalised Solutions",
                  text: "Accounting and tax support based on your financial details and reporting requirements.",
                },
                {
                  title: "Compliance Assistance",
                  text: "Guidance to understand relevant Indian tax rules and applicable disclosure requirements.",
                },
                {
                  title: "Organised Documentation",
                  text: "Support for maintaining structured financial records and relevant supporting documents.",
                },
                {
                  title: "Transparent Communication",
                  text: "Clear communication about accounting requirements, documentation and service processes.",
                },
                {
                  title: "Timely Assistance",
                  text: "Professional support to help organise information and address relevant reporting timelines.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5B800]/20">
                    <svg
                      className="h-5 w-5 text-[#0B2A4A]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 12l4 4L19 6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA SECTION ================= */}
        <section className="bg-[#0B2A4A] py-12 sm:py-14 md:py-16">
          <div className="mx-auto max-w-[1000px] px-4 text-center sm:px-6 lg:px-8">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
              Get Professional Assistance
            </span>

            <h2 className="mb-4 text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
              Need Foreign Accounting Support in Ahmedabad?
            </h2>

            <p className="mx-auto mb-7 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base">
              Contact Akshar Tax Consultancy for professional
              assistance with foreign income reporting, DTAA,
              overseas asset disclosures and international tax
              requirements in Nikol and Ahmedabad.
            </p>

            <a
              href="/contact"
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#F5B800] px-7 py-3.5 text-sm font-bold text-black transition hover:bg-white sm:w-auto"
            >
              Get Your Foreign Accounting Consultation
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ForeignAccountingDetailed;
