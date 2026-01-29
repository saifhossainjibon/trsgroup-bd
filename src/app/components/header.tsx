"use client";
import React, { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Home,
  Building2,
  Briefcase,
  Users,
  FileText,
  Phone,
  UserCheck,
  Mail,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Scrollnext from "./Scrollnext";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const companies = [
    {
      id: "trs-global",
      name: "TRS GLOBAL SERVICES LTD.",
      service:
        "Worldwide Courier Service (International & Domestic), Outsourcing, Indentor, Importar Exporter, Supplier & Transport",
      image: "/Assets/trs-global-logo1.png",
      slug: "trs-global-services-ltd",
    },
    {
      id: "promico-logistic",
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      service: "Worldwide Freight Forwarding",
      image: "/Assets/promico-logo.png",
      slug: "promico-logistic-bangladesh-ltd",
    },
    {
      id: "trs-syndicate",
      name: "TRS SYNDICATE",
      service:
        "Govt. Authorised Customs Clearing & Forwarding Agent. Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon), EPZ (Dhaka, Adamjee, Cumilla, Chattogram), I.C.D.",
      image: "/Assets/trs-syndicate-logo.png",
      slug: "trs-syndicate",
    },
    {
      id: "badal-enterprise",
      name: "BADAL ENTERPRISE",
      service:
        "Govt. Authorised Customs Clearing & Forwarding Agent. Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon), EPZ (Dhaka, Adamjee, Cumilla, Chattogram), I.C.D.",
      image: "/Assets/trs-hroup-badal-enterprise.png",
      slug: "badal-enterprise",
    },
    {
      id: "rr-fashion",
      name: "R.R. FASHIONS",
      service: "Importer, Exporter & Suplier",
      image: "/Assets/rr-fashion-logo.png",
      slug: "r.r-fashions",
    },
    {
      id: "r.r-fashion",
      name: "R.R. FASHIONS",
      service: "Our Brand TRS GROUP Readymade Garments and Others",
      image: "/Assets/trsonly.png",
      slug: "r.r-fashions",
    },
  ];

  const services = [
    { id: "freight-forwarding", name: "Worldwide Freight Forwarding" },
    {
      id: "worldwide-courier-service",
      name: "Worldwide Courier Service (Domestic & International)",
    },
    {
      id: "Customs-Clearing-Forwarding",
      name: "Govt. Authorised Customs Clearing & Forwarding Agent",
    },
    { id: "Indentor-&-Out-Sourcing", name: "Indentor & Outsourcing" },
    {
      id: "Importar-Exporter-Supplier",
      name: "Importer, Exporter, Supplier & Our Brand TRS GROUP Readymade Garments and Others",
    },
    { id: "Transportion", name: "Transportation" },
  ];

  const navigationItems = [
    { name: "Apply For Jobs", href: "/careers", icon: UserCheck },
    { name: "News", href: "/blogs", icon: FileText },
    { name: "About", href: "/about-us", icon: Users },
    { name: "Contact", href: "/contact-us", icon: Phone },
  ];
  // const slcompanies = [
  //   {
  //     id: 1,
  //     name: "TRS GLOBAL SERVICES LTD.",
  //     icon: "/Assets/pic/trsglobal.png",
  //     href: "/our-companies/trs-global-services-ltd",
  //     services:
  //       "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
  //   },
  //   {
  //     id: 2,
  //     name: "PROMICO LOGISTIC BANGLADESH LTD.",
  //     icon: "/Assets/pic/promico.png",
  //     href: "/our-companies/promico-logistic-bangladesh-ltd",
  //     services: "Freight Forward",
  //   },
  //   {
  //     id: 3,
  //     name: "TRS SYNDICATE",
  //     icon: "/Assets/pic/trssyndicate.png",
  //     href: "/our-companies/trs-syndicate",
  //     services:
  //       "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
  //   },
  //   {
  //     id: 4,
  //     name: "BADAL ENTERPRISE",
  //     icon: "/Assets/pic/badalenterprise.png",
  //     href: "/our-companies/badal-enterprise",
  //     services:
  //       "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
  //   },
  //   {
  //     id: 5,
  //     name: "R.R. FASHIONS",
  //     icon: "/Assets/pic/rrfashions.png",
  //     href: "/our-companies/r.r-fashions",
  //     services:
  //       "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
  //   },
  // ];

  const socialLinks = [
    {
      icon: "/Assets/facebook.png",
      color: "hover:bg-blue-600",
      href: "https://www.facebook.com/trsgroup.bd/",
      label: "Facebook",
    },
    {
      icon: "/Assets/twitter.png",
      color: "hover:bg-blue-400",
      href: "https://x.com/trsgroup_bd",
      label: "Twitter",
    },
    {
      icon: "/Assets/linkedin.png",
      color: "hover:bg-blue-700",
      href: "https://www.linkedin.com/company/trs-group-bd/",
      label: "LinkedIn",
    },
    {
      icon: "/Assets/instagram.png",
      color: "hover:bg-pink-600",
      href: "https://www.instagram.com/trs_group_bd/",
      label: "Instagram",
    },
    {
      icon: "/Assets/youtube.png",
      color: "hover:bg-red-600",
      href: "https://www.youtube.com/@TRSGROUPBD",
      label: "YouTube",
    },
  ];

  const toggleMobileDropdown = (dropdown: string) => {
    setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
  };

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed w-full z-50 bg-white shadow-sm">
        {/* <div className="flex my-1 group overflow-hidden">
          <div className="flex animate-marquee group-hover:animate-pause space-x-4 sm:space-x-6 md:space-x-8">
            {[...slcompanies, ...slcompanies].map((company, index) => (
              <div
                key={`company-${company.id}-${index}`}
                className="flex-shrink-0 border border-gray-300 rounded-lg transition-all duration-300"
              >
                <Link href={company.href}>
                  <div className="cursor-pointer p-2">
                    <div className="relative h-[90px] w-[150px] flex items-center justify-center">
                      <Image
                        src={company.icon}
                        alt={`${company.name} logo`}
                        width={150}
                        height={90}
                        className="object-contain"
                        sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div> */}
        <Scrollnext />
        {/* Main Navigation */}
        <section className="border-4 border-transparent bg-gradient-to-r from-[#2e3192] via-[#c77a2a] to-[#2b8a44] bg-origin-border">
          <div className="max-w-[100%] mx-auto  bg-white">
            <div className="flex items-center px-2 pb-1">
              {/* Logo - 80% on mobile, 20% on desktop */}
              <div className="w-4/5 lg:w-1/3 flex items-start">
                <Link href="/" className="flex items-start justify-start">
                  <Image
                    src="/Assets/trsgroup-sologan.png"
                    alt="TRS Group Logo"
                    width={360}
                    height={300}
                    className="w-full h-full object-contain"
                  />
                </Link>
              </div>

              {/* Desktop Navigation - 80% width on desktop */}
              <nav className="hidden lg:flex items-center justify-end  w-4/5 text-lg ">
                <Link
                  href="/"
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors text-lg"
                >
                  Home
                </Link>

                {/* Companies Dropdown */}
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
                    {/* <Building2 size={18} /> */}
                    Companies
                    <ChevronDown size={16} />
                  </button>
                  <div className="left-1/2 -translate-x-1/2 absolute top-full mt-2 w-[70rem] bg-blue-800 p-6 shadow-2xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 grid grid-cols-2 gap-6">
                    {companies.map((company) => (
                      <Link
                        key={company.id}
                        href={`/our-companies/${company.slug}`}
                        className="flex items-center gap-2 bg-white rounded-xl p-4 transition cursor-pointer"
                      >
                        <Image
                          src={company.image}
                          alt={company.name}
                          width={100}
                          height={100}
                          className="rounded-lg object-contain"
                        />
                        <div>
                          <h3 className="font-ethnocentric font text-lg">
                            {company.name}
                          </h3>
                          <p className="text-base">{company.service}</p>
                          <div className="flex gap-6">
                            <div className="flex justify-center gap-6">
                              <div
                                // href="tel:+8801716856162"
                                className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
                              >
                                <Phone className="w-4 h-4 text-green-600" />
                                <span className="text-green-700 text-sm font-semibold">
                                  +8801716856162
                                </span>
                              </div>

                              <div
                                // href="mailto:info@trsgroupbd.com?cc=rafiqul@trsgroupbd.com"
                                className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
                              >
                                <Mail className="w-4 h-4 text-green-600" />
                                <span className="text-green-700 text-sm font-semibold">
                                  info@trsgroupbd.com
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
                {/* Services Dropdown */}
                <div className="relative group">
                  <button className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors">
                    {/* <Briefcase size={18} /> */}
                    Services
                    <ChevronDown size={16} />
                  </button>
                  <div className="absolute left-0 top-full mt-2 w-104 bg-blue-800  shadow-lg  opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
                    <div className="p-2">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          href={`/our-services/${service.id}`}
                          className="block px-4 py-3 text-white hover:text-blue-600 mb-2 border border-gray-50/20 hover:bg-gray-50 transition-colors"
                        >
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                {navigationItems.map((item) => {
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
              {/* Mobile Menu Button - 20% on mobile */}
              <div className="w-1/5 lg:hidden flex justify-end">
                <button
                  className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

              <div className="hidden md:flex gap-1 justify-center">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200"
                      aria-label={social.label}
                    >
                      <Image
                        src={Icon}
                        alt="TRS Group Logo"
                        width={30}
                        height={30}
                        className="object-contain"
                      />
                    </a>
                  );
                })}
              </div>
              {/* Here I want place the logos */}
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
              <div className="lg:hidden bg-white border-t border-gray-200">
                <nav className="flex flex-col py-2">
                  {/* Home */}
                  <Link
                    href="/"
                    className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Home size={20} />
                    Home
                  </Link>
                  {/* Companies Dropdown Mobile */}
                  <div className="border-b border-gray-100">
                    <button
                      className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
                      onClick={() => toggleMobileDropdown("companies")}
                    >
                      <div className="flex items-center gap-3">
                        <Building2 size={20} />
                        Our Companies
                      </div>
                      <ChevronDown
                        size={16}
                        className={`transform transition-transform ${
                          mobileDropdown === "companies" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileDropdown === "companies" && (
                      <div className="bg-gray-50 px-6 py-2 space-y-2">
                        {companies.map((company) => (
                          <Link
                            key={company.id}
                            href={`/our-companies/${company.slug}`}
                            className="flex items-center gap-3 py-2 text-gray-600 hover:text-blue-600 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            <Image
                              src={company.image}
                              alt={company.name}
                              width={32}
                              height={32}
                              className="rounded object-contain"
                            />
                            <div>
                              <div className="font-medium text-sm">
                                {company.name}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Services Dropdown Mobile */}
                  <div className="border-b border-gray-100">
                    <button
                      className="flex items-center justify-between w-full px-6 py-3 text-gray-700 font-medium"
                      onClick={() => toggleMobileDropdown("services")}
                    >
                      <div className="flex items-center gap-3">
                        <Briefcase size={20} />
                        Our Services
                      </div>
                      <ChevronDown
                        size={16}
                        className={`transform transition-transform ${
                          mobileDropdown === "services" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileDropdown === "services" && (
                      <div className="bg-gray-50 px-6 py-2 space-y-2">
                        {services.map((service) => (
                          <Link
                            key={service.id}
                            href={`/our-services/${service.id}`}
                            className="block py-2 text-gray-600 hover:text-blue-600 transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                  {/* Other Navigation Items */}
                  {navigationItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-6 py-3 text-gray-700 font-medium border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <IconComponent size={20} />
                        {item.name}
                      </Link>
                    );
                  })}
                  <div className="flex gap-1 justify-center">
                    {socialLinks.map((social, idx) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={idx}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-10 h-10 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center transition-all duration-200 `}
                          aria-label={social.label}
                        >
                          <Image
                            src={Icon}
                            alt="TRS Group Logo"
                            width={30}
                            height={30}
                            className="object-contain"
                          />
                        </a>
                      );
                    })}
                  </div>
                </nav>
              </div>
            )}
          </div>
        </section>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          @keyframes marquee-reverse {
            0% {
              transform: translateX(-50%);
            }
            100% {
              transform: translateX(0);
            }
          }

          .animate-marquee {
            animation: marquee 10s linear infinite;
          }

          .animate-marquee-reverse {
            animation: marquee-reverse 35s linear infinite;
          }

          .group:hover .animate-marquee,
          .group:hover .animate-marquee-reverse {
            animation-play-state: paused;
          }

          /* Responsive animations */
          @media (max-width: 768px) {
            .animate-marquee {
              animation-duration: 10s;
            }
            .animate-marquee-reverse {
              animation-duration: 25s;
            }
          }

          @media (max-width: 640px) {
            .animate-marquee {
              animation-duration: 5s;
            }
            .animate-marquee-reverse {
              animation-duration: 20s;
            }
          }

          /* Reduced motion support */
          @media (prefers-reduced-motion: reduce) {
            .animate-marquee,
            .animate-marquee-reverse {
              animation: none;
            }
          }

          /* Extra small devices */
          @media (max-width: 480px) {
            .xs\\:grid-cols-3 {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          /* Line clamp utility */
          .line-clamp-2 {
            overflow: hidden;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
          }
        `}</style>
      </header>

      {/* Header Spacer - This creates space for the fixed header */}
      <div className="h-[180px] md:h-[190px] "></div>
    </>
  );
};
export default Header;
