// import React from "react";
// import Image from "next/image";
// import Link from "next/link";

// const Scrollnext: React.FC = () => {
//     const slcompanies = [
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
//     name: "R.R. FASHIONS",
//     icon: "/Assets/pic/rrfashions.png",
//     href: "/our-companies/r.r-fashions",
//     services: "Importer, Exporter & Supplier",
//   },
//   {
//     id: 5,
//     name: "BADAL ENTERPRISE",
//     icon: "/Assets/pic/badalenterprise.png",
//     href: "/our-companies/badal-enterprise ",
//     services:
//       "Customs C&F Agent for Chittagong, Mongla, Dhaka A.F.U. , I.C.D. & Benapole",
//   },
// ];
//   return (
//     <div className="w-full overflow-hidden pt-10">
//       {/* scroll aniumation  */}
//       <div className="flex my-2 group">
//         <div className="flex animate-marquee group-hover:animate-pause space-x-4 sm:space-x-6 md:space-x-8">
//           {[...slcompanies, ...slcompanies].map((company, index) => (
//             <div
//               key={`first-${company.id}-${index}`}
//               className="flex-shrink-0  rounded-lg 0 transition-all duration-300"
//             >
//               <Link href={company.href} passHref>
//                 <div className="cursor-pointer">
//                   {/* Only the image is visible and clickable */}
//                   <div className="relative h-[100px] w-auto px-3 sm:px-4">
//                     <Image
//                       src={company.icon}
//                       alt={`${company.name} logo`}
//                       width={0}
//                       height={30}
//                       className="object-contain h-[100px] w-auto"
//                       sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
//                     />
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//       <style jsx>{`
//         @keyframes marquee {
//           0% {
//             transform: translateX(0);
//           }
//           100% {
//             transform: translateX(-50%);
//           }
//         }

//         @keyframes marquee-reverse {
//           0% {
//             transform: translateX(-50%);
//           }
//           100% {
//             transform: translateX(0);
//           }
//         }

//         .animate-marquee {
//           animation: marquee 10s linear infinite;
//         }

//         .animate-marquee-reverse {
//           animation: marquee-reverse 10s linear infinite;
//         }

//         .group:hover .animate-marquee,
//         .group:hover .animate-marquee-reverse {
//           animation-play-state: paused;
//         }

//         /* Responsive animations */
//         @media (max-width: 768px) {
//           .animate-marquee {
//             animation-duration: 10s;
//           }
//           .animate-marquee-reverse {
//             animation-duration: 25s;
//           }
//         }

//         @media (max-width: 640px) {
//           .animate-marquee {
//             animation-duration: 5s;
//           }
//           .animate-marquee-reverse {
//             animation-duration: 5s;
//           }
//         }

//         /* Reduced motion support */
//         @media (prefers-reduced-motion: reduce) {
//           .animate-marquee,
//           .animate-marquee-reverse {
//             animation: none;
//           }
//         }

//         /* Extra small devices */
//         @media (max-width: 480px) {
//           .xs\\:grid-cols-3 {
//             grid-template-columns: repeat(3, 1fr);
//           }
//         }

//         /* Line clamp utility */
//         .line-clamp-2 {
//           overflow: hidden;
//           display: -webkit-box;
//           -webkit-box-orient: vertical;
//           -webkit-line-clamp: 2;
//         }
//       `}</style>
//     </div>
//   );
// }

// export default Scrollnext;

import React from "react";
import Image from "next/image";
import Link from "next/link";

const Scrollnext: React.FC = () => {
  const slcompanies = [
    {
      id: 1,
      name: "TRS GLOBAL SERVICES LTD.",
      icon: "/Assets/pic/trsglobal.png",
      href: "/our-companies/trs-global-services-ltd",
    },
    {
      id: 2,
      name: "PROMICO LOGISTIC BANGLADESH LTD.",
      icon: "/Assets/pic/promico.png",
      href: "/our-companies/promico-logistic-bangladesh-ltd",
    },
    {
      id: 3,
      name: "TRS SYNDICATE",
      icon: "/Assets/pic/trssyndicate.png",
      href: "/our-companies/trs-syndicate",
    },
    {
      id: 4,
      name: "R.R. FASHIONS",
      icon: "/Assets/pic/rrfashions.png",
      href: "/our-companies/r.r-fashions",
    },
    {
      id: 5,
      name: "BADAL ENTERPRISE",
      icon: "/Assets/pic/badalenterprise.png",
      href: "/our-companies/badal-enterprise", // ✅ removed trailing space
    },
  ];

  return (
    <div className="w-full overflow-hidden py-1">
      <div className="group">
        {/* TRACK */}
        <div className="marquee-track flex items-center">
          {/* GROUP A */}
          <div className="marquee-group flex items-center">
            {slcompanies.map((company) => (
              <div key={`a-${company.id}`} className="item">
                <Link href={company.href} className="block">
                  <div className="card">
                    <div className="relative h-[80px]">
                      <Image
                        src={company.icon}
                        alt={`${company.name} logo`}
                        width={180}
                        height={80}
                        className="object-contain h-[80px] w-auto"
                        sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* GROUP B (duplicate) */}
          <div className="marquee-group flex items-center" aria-hidden="true">
            {slcompanies.map((company) => (
              <div key={`b-${company.id}`} className="item">
                <Link href={company.href} className="block">
                  <div className="card">
                    <div className="relative h-[80px]">
                      <Image
                        src={company.icon}
                        alt={`${company.name} logo`}
                        width={180}
                        height={80}
                        className="object-contain h-[80px] w-auto"
                        sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, 150px"
                      />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Controls spacing between items */
        .item {
          flex: 0 0 auto;
          padding: 0 12px; /* similar to your px-3 sm:px-4 vibe */
        }

        /* Light border + shadow */
        .card {
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.8);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
          padding: 10px 14px;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }
        .card:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
        }

        /* The key: make track exactly 2x width by having 2 identical groups */
        .marquee-track {
          width: max-content;
          will-change: transform;
          animation: marquee 30s linear infinite;
          transform: translate3d(0, 0, 0);
        }

        /* Each group should be same width */
        .marquee-group {
          display: flex;
          align-items: center;
        }

        /* Pause on hover */
        .group:hover .marquee-track {
          animation-play-state: paused;
        }

        /* Move exactly half of the track (one group width) */
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        /* Responsive speed tweaks */
        @media (max-width: 640px) {
          .marquee-track {
            animation-duration: 50s;
          }
          .item {
            padding: 0 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Scrollnext;
