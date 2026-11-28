import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Header from "../component/Header";
import Footer from "../component/Footer";

import {
  FaCheckCircle,
  FaCalculator,
  FaFileInvoice,
  FaChartLine,
  FaHandshake,
  FaArrowRight,
} from "react-icons/fa";

import a1 from "../assets/akshar.jpeg";
import a2 from "../assets/Jaynish.jpeg";
import bgImage from "../assets/bg1.webp";

const teamMembers = [
  {
    name: "Akash Vanecha",
    role: "Founder & Tax Consultant",
    image: a1,
    experience: "8+ Years of Experience",
    description:
      "Akash Vanecha brings over 8 years of experience in accounts, finance, audit and taxation. He specializes in strategic tax planning, corporate auditing, direct and indirect tax compliance, and financial advisory services. Practicing dedicatedly since August 2016, he has represented clients before various adjudicating authorities and appellate tribunals, helping resolve complex tax matters. His expertise supports businesses with practical financial guidance, regulatory compliance and tailored taxation solutions.",
    expertise: [
      "Strategic Tax Planning",
      "Direct & Indirect Tax Compliance",
      "Corporate Audit & Assurance",
      "Accounts & Financial Advisory",
    ],
  },
  {
    name: "Jaynish Patel",
    role: "Co-Founder & Audit Specialist",
    image: a2,
    experience: "8+ Years of Experience",
    description:
      "Jaynish Patel has over 8 years of experience in project finance, government subsidy advisory and business consulting. He specializes in project loan assistance, financial restructuring, banking compliance and business growth strategies. Throughout his career, he has worked with national and international corporations, helping businesses optimize financial resources, explore funding opportunities and plan operational expansion. His expertise supports informed financial decisions and sustainable business development.",
    expertise: [
      "Project Finance & Business Loans",
      "Government Subsidy Advisory",
      "Financial Restructuring",
      "Business & Banking Advisory",
    ],
  },
];

const expertiseServices = [
  {
    icon: <FaCalculator />,
    title: "Tax & GST Consultancy",
    description:
      "Get professional support for GST compliance, income tax filing and effective tax planning.",
  },
  {
    icon: <FaFileInvoice />,
    title: "Audit & Financial Advisory",
    description:
      "Access reliable audit, accounting and financial consultancy for better business management.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Finance & Subsidy",
    description:
      "Explore project finance, business loans and government subsidy opportunities with expert guidance.",
  },
];

function Team() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main>
        {/* HERO / BANNER SECTION */}
        <section
          className="relative flex min-h-[260px] items-center overflow-hidden bg-cover bg-center py-16 sm:min-h-[320px] sm:py-20 md:min-h-[380px] md:py-24"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 z-10 bg-[#0B2A4A]/80"></div>

          <div
            className="absolute right-0 top-0 z-20 hidden h-full w-2/5 bg-[#0A1F3A]/50 md:block"
            style={{
              clipPath:
                "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)",
            }}
          ></div>

          <div className="relative z-30 mx-auto w-full max-w-[1300px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center md:items-start md:text-left">
              <h1 className="text-center font-primary text-3xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
     Our Management
              </h1>

              <nav
                className="mt-4 flex items-center justify-center gap-2 text-sm text-white sm:text-base md:justify-start"
                aria-label="Breadcrumb"
              >
                <Link
                  to="/"
                  className="text-white no-underline transition hover:text-[#F5B800]"
                >
                  Home
                </Link>

                <span className="text-white/70">&gt;</span>

                <span className="font-semibold text-[#F5B800]">
                  Our Team
                </span>
              </nav>
            </div>
          </div>
        </section>

        {/* TEAM INTRODUCTION */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
              Meet Our Experts
            </span>

            <h2 className="mt-2 text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl md:text-4xl">
              Experienced Professionals for Your Financial Needs
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base text-justify">
              At Akshar Tax Consultancy, our experienced professionals
              provide reliable tax consultancy, GST compliance,
              accounting, audit and financial advisory services.
              With expertise in taxation, project finance, government
              subsidies and business planning, our team supports
              individuals and businesses with practical financial
              guidance and compliance solutions in Ahmedabad.
            </p>
          </div>
        </section>

        {/* TEAM MEMBERS */}
        <section className="bg-[#F7F9FC] py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-14 sm:space-y-20">
              {teamMembers.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div
                    className={`grid items-center md:grid-cols-2 ${
                      index % 2 === 1
                        ? "md:[&>div:first-child]:order-2"
                        : ""
                    }`}
                  >
                    {/* MEMBER IMAGE */}
                    <div className="flex h-[300px] justify-center overflow-hidden bg-[#EAF0F6] sm:h-[380px] md:h-full md:min-h-[490px]">
                      <img
                        src={member.image}
                        alt={`${member.name} - ${member.role} at Akshar Tax Consultancy`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    </div>

                    {/* MEMBER DETAILS */}
                    <div className="p-5 sm:p-8 md:p-9 lg:p-10">
                      <span className="inline-flex items-center rounded-full bg-[#F5B800]/15 px-4 py-2 text-xs font-bold text-[#0B2A4A] sm:text-sm">
                        {member.experience}
                      </span>

                      <h2 className="mt-4 text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl">
                        {member.name}
                      </h2>

                      <h3 className="mt-2 text-base font-semibold text-[#B88900] sm:text-lg">
                        {member.role}
                      </h3>

                      <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                        {member.description}
                      </p>

                      <div className="mt-6">
                        <h4 className="mb-4 text-lg font-bold text-[#0B2A4A]">
                          Areas of Expertise
                        </h4>

                        <ul className="grid gap-3 sm:grid-cols-2">
                          {member.expertise.map((item, expertiseIndex) => (
                            <li
                              key={expertiseIndex}
                              className="flex items-start gap-2 text-sm leading-6 text-gray-600"
                            >
                              <FaCheckCircle className="mt-1 shrink-0 text-[#F5B800]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* PROFESSIONAL EXPERTISE */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#F5B800]">
              Our Expertise
            </span>

            <h2 className="mt-2 text-2xl font-bold leading-snug text-[#0B2A4A] sm:text-3xl md:text-4xl">
              Professional Expertise in Tax & Financial Services
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base text-justify">
              Our team provides comprehensive financial consultancy
              services, including GST registration and compliance,
              income tax filing, audit and assurance, accounting,
              project finance and government subsidy guidance.
              We help businesses manage financial responsibilities
              and make informed decisions through professional support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertiseServices.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group flex h-full flex-col items-center rounded-xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F5B800]/50 hover:shadow-lg sm:p-8"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B2A4A]/5 text-3xl text-[#F5B800] transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-[#0B2A4A]">
                  {service.icon}
                </div>

                <h3 className="mb-3 text-lg font-bold text-[#0B2A4A] sm:text-xl">
                  {service.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600 sm:text-base">
                  {service.description}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 sm:mb-16 lg:px-8">
          <div className="rounded-2xl bg-[#0B2A4A] px-5 py-10 text-center sm:px-10 sm:py-14">
            <FaHandshake className="mx-auto mb-4 text-4xl text-[#F5B800]" />

            <h2 className="mx-auto max-w-3xl text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
              Get Professional Tax & Financial Guidance
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              Connect with our team for reliable GST, income tax,
              accounting, project finance and financial consultancy
              services.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-lg bg-[#F5B800] px-7 py-3 text-sm font-bold text-[#0B2A4A] no-underline transition-all duration-300 hover:bg-white sm:text-base"
            >
              Contact Our Team
              <FaArrowRight />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Team;
