import React from "react";
import Image from "next/image";
import Link from "next/link";

const Scrollnext: React.FC = () => {
    const slcompanies = [
  {
    id: 1,
    name: "TRS GLOBAL SERVICES LTD.",
    icon: "/Assets/pic/1.png",
    href: "/our-companies/trs-global-services-ltd",
    services:
      "Domestic & International Courier Service, Importar, Exporter, Supplier, Transport, Indentor & Out Sourcing",
  },
  {
    id: 2,
    name: "PROMICO LOGISTIC BANGLADESH LTD.",
    icon: "/Assets/pic/2.png",
    href: "/our-companies/promico-logistic-bangladesh-ltd",
    services: "Freight Forward",
  },
  {
    id: 3,
    name: "TRS SYNDICATE",
    icon: "/Assets/pic/3.png",
    href: "/our-companies/trs-syndicate",
    services:
      "Govt Authorised Customs C&F Agent for Dhaka, Chattogram, Mongla, Benapole DEPZ, AEPZ & Cumilla EPZ",
  },
  // {
  //   id: 4,
  //   name: "R.R. FASHIONS",
  //   icon: "/Assets/pic/3.png",
  //   href: "/our-companies/r.r-fashions",
  //   services: "Importer, Exporter & Supplier",
  // },
  // {
  //   id: 5,
  //   name: "BADAL ENTERPRISE",
  //   icon: "/Assets/pic/3.png",
  //   href: "/our-companies/badal-enterprise ",
  //   services:
  //     "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
  // },
];
  return (
    <div className="w-full overflow-hidden pt-10">
      {/* scroll aniumation  */}
      <div className="flex my-2 group">
        <div className="flex animate-marquee-reverse group-hover:animate-pause space-x-4 sm:space-x-6 md:space-x-8">
          {[...slcompanies, ...slcompanies].map((company, index) => (
            <div
              key={`first-${company.id}-${index}`}
              className="flex-shrink-0  rounded-lg 0 transition-all duration-300"
            >
              <Link href={company.href} passHref>
                <div className="cursor-pointer">
                  {/* Only the image is visible and clickable */}
                  <div className="relative h-[100px] w-auto px-3 sm:px-4">
                    <Image
                      src={company.icon}
                      alt={`${company.name} logo`}
                      width={0}
                      height={30}
                      className="object-contain h-[100px] w-auto"
                      sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
                    />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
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
          animation: marquee-reverse 10s linear infinite;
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
            animation-duration: 5s;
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
    </div>
  );
}

export default Scrollnext;



