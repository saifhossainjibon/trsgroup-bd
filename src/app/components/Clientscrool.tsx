"use client";
import React from "react";
import Image from "next/image";
import { Star, Crown } from "lucide-react";
import Link from "next/link";
const Clientscrool = () => {
  const brands = [
    { id: 1, icon: "/Assets/client logo/1.png" },
    { id: 2, icon: "/Assets/client logo/2.png" },
    { id: 3, icon: "/Assets/client logo/3.png" },
    { id: 4, icon: "/Assets/client logo/4.png" },
    { id: 5, icon: "/Assets/client logo/5.png" },
    { id: 6, icon: "/Assets/client logo/6.png" },
    { id: 7, icon: "/Assets/client logo/7.png" },
    { id: 8, icon: "/Assets/client logo/8.png" },
    { id: 9, icon: "/Assets/client logo/9.png" },
    { id: 10, icon: "/Assets/client logo/10.png" },
    { id: 11, icon: "/Assets/client logo/11.png" },
    { id: 12, icon: "/Assets/client logo/12.png" },
    { id: 13, icon: "/Assets/client logo/13.png" },
    { id: 14, icon: "/Assets/client logo/14.png" },
    { id: 15, icon: "/Assets/client logo/15.png" },
    { id: 16, icon: "/Assets/client logo/16.png" },
    { id: 17, icon: "/Assets/client logo/17.png" },
    { id: 18, icon: "/Assets/client logo/18.png" },
    { id: 19, icon: "/Assets/client logo/19.png" },
    { id: 20, icon: "/Assets/client logo/20.png" },
    { id: 21, icon: "/Assets/client logo/21.png" },
    { id: 22, icon: "/Assets/client logo/22.png" },
    { id: 23, icon: "/Assets/client logo/23.png" },
    { id: 24, icon: "/Assets/client logo/24.png" },
    { id: 25, icon: "/Assets/client logo/25.png" },
    { id: 26, icon: "/Assets/client logo/26.png" },
    { id: 27, icon: "/Assets/client logo/27.png" },
    { id: 28, icon: "/Assets/client logo/28.png" },
    { id: 29, icon: "/Assets/client logo/29.png" },
    { id: 30, icon: "/Assets/client logo/30.png" },
  ];

  const companies = [
    {
      id: 1,
      name: "TRS GLOBAL SERVICES LTD.",
      icon: "/Assets/trs-global-logo1.png",
      href: "/our-companies/trs-global-services-ltd",
      services:
        "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
    },
    {
      id: 2,
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      icon: "/Assets/promico-logo.png",
      href: "/our-companies/promico-logistic-bangladesh-ltd",
      services: "Freight Forward",
    },
    {
      id: 3,
      name: "TRS SYNDICATE",
      icon: "/Assets/trs-syndicate-logo.png",
      href: "/our-companies/trs-syndicate",
      services:
        "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
    },
    {
      id: 4,
      name: "R.R. FASHIONS",
      icon: "/Assets/rr-fashion-logo.png",
      href: "/our-companies/r.r-fashions",
      services: "Importer, Exporter & Supplier",
    },
    {
      id: 5,
      name: "BADAL ENTERPRISE",
      icon: "/Assets/trs-hroup-badal-enterprise.png",
      href: "/our-companies/badal-enterprise ",
      services:
        "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
    },
  ];

  return (
    <section className="relative py-8 sm:pb-12 md:pb-16 bg-gray-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/20 via-transparent to-transparent"></div>

      <div className="relative max-w-full mx-auto px-3 sm:px-4 lg:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <div className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-amber-400/10 border border-amber-400/20 mb-4 sm:mb-6">
            <div className="flex items-center gap-0.5 sm:gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3 h-3 sm:w-4 sm:h-4 text-amber-500"
                  fill="currentColor"
                />
              ))}
            </div>
            <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            <span className="text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
              Trusted by Industry Leaders
            </span>
          </div>

          <h2 className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 bg-clip-text font-serif tracking-wide text-transparent leading-tight">
            Partnered with Global Brands
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed px-4">
            Collaborating with world-renowned companies to deliver exceptional
            solutions and drive innovation across industries.
          </p>
        </div>
        {/* Logo Marquee Container */}
        <div className="relative">
          {/* First Marquee */}
          <div className="flex mb-4 sm:mb-6 md:mb-8 group">
            <div className="flex animate-marquee group-hover:animate-pause">
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={`first-${company.id}-${index}`}
                  className="flex-shrink-0 px-4 sm:px-6 md:px-8 transition-all duration-500 bg-white mx-2 sm:mx-3 p-3 sm:p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg group/card min-w-[280px] sm:min-w-[320px] md:min-w-[360px]"
                >
                  <Link href={company.href} passHref>
                  <div className="flex items-center">
                    <div className="relative w-24 h-12 sm:w-28 sm:h-14 md:w-32 md:h-16 transition-all duration-300 opacity-80 hover:opacity-100">
                      <Image
                        src={company.icon}
                        alt={`${company.name} logo`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                      />
                    </div>
                    <div className="flex-shrink-0 flex flex-col min-w-0 ml-3 sm:ml-4">
                      <span className="font-ethnocentric text-xs sm:text-sm font-bold text-gray-800 group-hover/card:text-gray-900 transition-colors duration-300 whitespace-nowrap truncate">
                        {company.name}
                      </span>
                      <span className="text-xs font-medium text-gray-600 leading-tight transition-colors duration-300 line-clamp-2">
                        {company.services}
                      </span>
                    </div>
                  </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Static Logo Grid */}
          <div className="relative mb-4 sm:mb-6 md:mb-8">
            
            <div className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-3 sm:gap-4 md:gap-6">
              {brands.map((brand) => (
                
                <div
                  key={brand.id}
                  className="flex items-center justify-center p-2 sm:p-3 bg-white rounded-lg shadow-md border border-gray-100 hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  
                  <div className="relative w-16 h-8 xs:w-18 xs:h-9 sm:w-20 sm:h-10 md:w-24 md:h-12 lg:w-28 lg:h-14">
                    <Image
                      src={brand.icon}
                      alt={`Client logo ${brand.id}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 480px) 64px, (max-width: 640px) 72px, (max-width: 768px) 80px, 96px, 112px"
                    />
                  </div>
                </div>

              ))}
            </div>
            
          </div>

          {/* Second Marquee (Reverse) */}
          <div className="flex group">
            <div className="flex animate-marquee-reverse group-hover:animate-pause">
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={`second-${company.id}-${index}`}
                  className="flex-shrink-0 px-4 sm:px-6 md:px-8 transition-all duration-500 hover:scale-105 bg-white mx-2 sm:mx-3 p-3 sm:p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-lg group/card min-w-[280px] sm:min-w-[320px] md:min-w-[360px]"
                >
                  <Link href={company.href} passHref>
                  <div className="flex items-center">
                    <div className="relative w-24 h-12 sm:w-28 sm:h-14 md:w-32 md:h-16 transition-all duration-300 opacity-80 hover:opacity-100">
                      <Image
                        src={company.icon}
                        alt={`${company.name} logo`}
                        fill
                        className="object-contain"
                        sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                      />
                    </div>
                    <div className="flex-shrink-0 flex flex-col min-w-0 ml-3 sm:ml-4">
                      <span className="font-ethnocentric text-xs sm:text-sm font-bold text-gray-800 group-hover/card:text-gray-900 transition-colors duration-300 whitespace-nowrap truncate">
                        {company.name}
                      </span>
                      <span className="text-xs font-medium text-gray-600 leading-tight transition-colors duration-300 line-clamp-2">
                        {company.services}
                      </span>
                    </div>
                  </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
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
          animation: marquee 40s linear infinite;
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
            animation-duration: 30s;
          }
          .animate-marquee-reverse {
            animation-duration: 25s;
          }
        }

        @media (max-width: 640px) {
          .animate-marquee {
            animation-duration: 25s;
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
    </section>
  );
};

export default Clientscrool;
