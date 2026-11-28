import React, { useEffect, useState } from "react";
import Footer from "../../component/Footer";
import Header from "../../component/Header";
import bgImage from "../../assets/bg1.webp";
import Loader from "../Loader";

const PayrollService = () => {
  const [loading, setLoading] = useState(true);

  // SEO Metadata
  useEffect(() => {
    const previousTitle = document.title;
    const description =
      "Get reliable payroll services in Nikol, Ahmedabad, including salary processing, employee records and statutory compliance for your business.";

    document.title =
      "Payroll Services in Nikol, Ahmedabad | Akshar Tax Consultancy";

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
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const payrollServices = [
    {
      title: "Salary Processing",
      description:
        "Get accurate monthly salary processing, payslip preparation, tax deductions and reimbursement management.",
      icon: (
        <path d="M4 4h16v2H4V4zm0 6h16v2H4v-2zm0 6h10v2H4v-2z" />
      ),
    },
    {
      title: "Statutory Compliance",
      description:
        "Get support for PF, ESI, Professional Tax, TDS and applicable labour law compliance requirements.",
      icon: (
        <path d="M12 1L3 5v6c0 5.25 3.66 10.74 9 12 5.34-1.26 9-6.75 9-12V5l-9-4zM5 7.03l7-3.11 7 3.11V11c0 4.39-3.08 8.88-7 10-3.92-1.12-7-5.61-7-10V7.03z" />
      ),
    },
    {
      title: "Employee Records Management",
      description:
        "Maintain organised employee records with support for attendance, leave management and HR documentation.",
      icon: (
        <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z" />
      ),
    },
    {
      title: "Year-End Payroll Reports",
      description:
        "Prepare organised Form 16, tax reports and audit-ready payroll documents for year-end requirements.",
      icon: (
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14l4-4h12c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" />
      ),
    },
  ];

  const payrollBenefits = [
    "Accurate monthly salary calculations",
    "Organised employee payroll records",
    "Payslip and reimbursement support",
    "Statutory compliance assistance",
    "Payroll documentation management",
    "Year-end payroll reporting support",
  ];

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen overflow-x-hidden font-sans">
      <Header />

      {/* ================= HERO / BANNER SECTION ================= */}
      <section
        className="relative flex min-h-[300px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[340px] sm:py-20 md:min-h-[380px] md:py-24"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <div className="absolute inset-0 z-10 bg-[#0B2A4A]/75"></div>

        <div
          className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% 100%, 20% 100%)",
          }}
        ></div>

        <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center md:items-start">
            <h1 className="text-center font-primary text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl md:text-left">
              Payroll Services 
            </h1>

            <nav
              className="mt-3 flex justify-center md:justify-start"
              aria-label="Breadcrumb"
            >
              <ol className="flex flex-wrap items-center justify-center gap-y-1 text-sm text-white sm:text-base md:justify-start">
                <li>
                  <a
                    href="/"
                    className="text-white transition hover:underline"
                  >
                    Home
                  </a>
                </li>

                <li className="flex items-center">
                  <span className="mx-2 text-white">&gt;</span>
                  <a
                    href="/service"
                    className="text-white transition hover:underline"
                  >
                    Services
                  </a>
                </li>

                <li className="flex items-center">
                  <span className="mx-2 text-white">&gt;</span>
                  <span className="font-semibold text-[#F5B800]">
                    Payroll
                  </span>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT SECTION ================= */}
      <section className="bg-gray-50 py-10 sm:py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">

          {/* SECTION INTRODUCTION */}
          <div className="mb-10 text-center sm:mb-12">
            <h2 className="mb-3 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
              Professional Payroll Processing and Compliance Services
            </h2>

            <p className="mx-auto max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Simplify your business payroll with reliable payroll
              services in Nikol, Ahmedabad. Akshar Tax Consultancy
              supports salary processing, employee records and
              statutory compliance. We help businesses manage payroll
              responsibilities accurately while saving valuable time.
            </p>
          </div>

          {/* ================= ABOUT PAYROLL SERVICES ================= */}
          <div className="mb-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">

            {/* IMAGE */}
            <div className="mb-2 lg:mb-0">
              <img
                src="https://img.freepik.com/free-photo/top-view-payroll-concept-with-items_23-2149103952.jpg"
                alt="Professional payroll processing services in Nikol Ahmedabad"
                className="mx-auto h-auto w-full rounded-lg object-cover shadow-sm"
                loading="lazy"
              />
            </div>

            {/* CONTENT */}
            <div>
              <h2 className="mb-4 text-2xl font-semibold leading-snug text-gray-900">
                Reliable Payroll Processing and Compliance Solutions
              </h2>

              <p className="mb-5 text-sm leading-7 text-gray-600 sm:text-base">
                Managing employee salaries and payroll compliance can
                be time-consuming. Our payroll services in Nikol help
                simplify monthly salary processing, payslip preparation,
                tax deductions and employee records.
              </p>

              <p className="mb-7 text-sm leading-7 text-gray-600 sm:text-base">
                At Akshar Tax Consultancy, we provide organised payroll
                management support for businesses in Nikol and
                Ahmedabad. From salary calculations to statutory
                documentation, we help businesses manage essential
                payroll activities efficiently.
              </p>

              {/* BENEFITS */}
              <div className="grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
                {payrollBenefits.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start text-sm text-gray-700"
                  >
                    <svg
                      className="mr-2 mt-1 h-4 w-4 shrink-0 text-green-500"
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
            </div>
          </div>

          {/* ================= PAYROLL SERVICES ================= */}
          <div className="mb-12">
            <div className="mb-8 text-center">
              <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                Our Payroll Services in Ahmedabad
              </h2>

              <p className="mx-auto max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
                Our payroll management services in Ahmedabad help
                businesses handle monthly salaries, employee
                documentation and statutory requirements. Explore our
                payroll support services for organised business
                operations.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {payrollServices.map((service, index) => (
                <div
                  key={index}
                  className="flex h-full flex-col rounded-lg bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B2A4A]/10">
                    <svg
                      className="h-6 w-6 text-[#0B2A4A]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {service.icon}
                    </svg>
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-gray-900">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= LOCATION SECTION ================= */}
          <div className="mb-12 rounded-lg bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">
            Simplified Payroll Management for Growing Businesses
            </h2>

            <p className="mb-4 text-sm leading-7 text-gray-600 sm:text-base">
              Akshar Tax Consultancy provides payroll management
              support for businesses looking for professional payroll
              services in Nikol, Ahmedabad. We help simplify salary
              administration, employee documentation and payroll
              compliance requirements.
            </p>

            <p className="text-sm leading-7 text-gray-600 sm:text-base">
              Whether you operate a startup, small business or
              established company, our payroll processing support
              helps organise essential payroll activities. Contact
              our team to discuss your business payroll requirements
              in Nikol and across Ahmedabad.
            </p>
          </div>

          {/* ================= WHY CHOOSE US ================= */}
          <div className="mb-12">
            <div className="mb-8 text-center">
              <h2 className="mb-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                Why Choose Our Payroll Services in Nikol?
              </h2>

              <p className="mx-auto max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
                Choose Akshar Tax Consultancy for organised payroll
                support, accurate salary processing and professional
                compliance assistance in Nikol and Ahmedabad.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="rounded-lg bg-white p-6 text-center shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Accurate Processing
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Organised salary calculations and payroll
                  documentation to support your business operations.
                </p>
              </div>

              <div className="rounded-lg bg-white p-6 text-center shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Compliance Support
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Assistance with applicable statutory payroll
                  requirements and employee-related documentation.
                </p>
              </div>

              <div className="rounded-lg bg-white p-6 text-center shadow-sm">
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  Business-Focused Service
                </h3>
                <p className="text-sm leading-6 text-gray-600">
                  Practical payroll management support for startups
                  and businesses in Ahmedabad.
                </p>
              </div>
            </div>
          </div>

          {/* ================= CTA SECTION ================= */}
          <div className="mt-10 text-center sm:mt-14">
            <h2 className="mb-3 text-xl font-semibold text-gray-900 sm:text-2xl">
              Simplify Your Payroll Management Today
            </h2>

            <p className="mx-auto mb-6 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              Looking for reliable payroll services in Nikol,
              Ahmedabad? Contact Akshar Tax Consultancy for
              professional payroll processing and compliance support
              for your business.
            </p>

            <div className="mt-6 flex justify-center">
              <a
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-6 py-3 font-bold text-black transition-all hover:opacity-90 sm:w-auto"
              >
                Contact Us for Payroll Services
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PayrollService;
