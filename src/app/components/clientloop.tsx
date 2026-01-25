"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

interface Brand {
  id: number;
  name: string;
  icon: string;
  href: string;
  services: string;
}

const TrustedBrands: React.FC = () => {
  const brands: Brand[] = [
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
      services: "Importer, Exporter & Suplier",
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

  // Color scheme for each card
  const getCardStyles = (id: number) => {
    const styles = [
      {
        bg: "bg-gradient-to-r from-blue-50 to-cyan-50",
        border: "border-blue-200",
        shadow: "shadow-blue-100",
      },
      {
        bg: "bg-gradient-to-r from-green-50 to-emerald-50",
        border: "border-green-200",
        shadow: "shadow-green-100",
      },
      {
        bg: "bg-gradient-to-r from-purple-50 to-violet-50",
        border: "border-purple-200",
        shadow: "shadow-purple-100",
      },
      {
        bg: "bg-gradient-to-r from-orange-50 to-amber-50",
        border: "border-orange-200",
        shadow: "shadow-orange-100",
      },
      {
        bg: "bg-gradient-to-r from-pink-50 to-rose-50",
        border: "border-pink-200",
        shadow: "shadow-pink-100",
      },
    ];
    return styles[(id - 1) % styles.length];
  };

  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white border-b border-gray-200 py-3">
      <div className="relative max-w-full mx-auto">
        {/* Logo Marquee Container */}
        <div className="relative">
          <div className="flex group">
            <div className="flex animate-marquee group-hover:animate-pause">
              {[...brands, ...brands].map((brand, index) => {
                const styles = getCardStyles(brand.id);
                return (
                  <div
                    key={`brand-${brand.id}-${index}`}
                    className="flex-shrink-0 px-3 transition-all duration-500 hover:scale-105"
                  >
                    <Link href={brand.href} passHref>
                      <div className="relative transition-all duration-300 cursor-pointer group/card">
                        {/* Card Container */}
                        <div
                          className={`
                          h-16 border-2 ${styles.border} rounded-4xl p-4 
                          ${styles.bg} hover:${styles.bg.replace("50", "100")}
                          transition-all duration-300 flex items-center gap-4 mx-auto
                          shadow-lg hover:shadow-xl ${styles.shadow}
                          backdrop-blur-sm hover:backdrop-blur-0
                          transform hover:-translate-y-1
                        `}
                        >
                          {/* Image Container */}
                          <div className="relative w-12 h-12 flex-shrink-0 bg-white rounded-lg p-2 shadow-inner">
                            <Image
                              src={brand.icon}
                              alt={brand.name}
                              fill
                              className="object-contain"
                              sizes="48px"
                            />
                          </div>

                          {/* Text Content */}
                          <div className="flex-shrink-0 flex flex-col min-w-0">
                            <span className="font-ethnocentric text-sm font-bold text-gray-800 group-hover/card:text-gray-900 transition-colors duration-300 whitespace-nowrap">
                              {brand.name}
                            </span>
                            <span className="text-xs font-medium text-green-600 leading-tight transition-colors duration-300 whitespace-nowrap">
                              {brand.services}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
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

        .animate-marquee {
          animation: marquee 40s linear infinite;
        }

        .group:hover .animate-marquee {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
          .px-3 {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }

          .h-16 {
            height: 4rem;
          }

          .gap-4 {
            gap: 1rem;
          }

          .w-12 {
            width: 3rem;
          }

          .h-12 {
            height: 3rem;
          }
        }

        @media (max-width: 640px) {
          .px-3 {
            padding-left: 0.5rem;
            padding-right: 0.5rem;
          }

          .text-sm {
            font-size: 0.75rem;
            line-height: 1rem;
          }

          .text-xs {
            font-size: 0.65rem;
            line-height: 0.9rem;
          }

          .h-16 {
            height: 3.5rem;
          }

          .p-4 {
            padding: 0.75rem;
          }
        }
      `}</style>
    </section>
  );
};

export default TrustedBrands;
