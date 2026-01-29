// "use client";
// import React from "react";
// import { motion, Variants } from "framer-motion";
// import Image from "next/image";
// // import Link from 'next/link';

// function GlobalNetworks() {
//   const brands = [
//     { id: 1, icon: "/Assets/flag/1.png", name: "Brand 1" },
//     { id: 2, icon: "/Assets/flag/2.png", name: "Brand 2" },
//     { id: 3, icon: "/Assets/flag/3.png", name: "Brand 3" },
//     { id: 4, icon: "/Assets/flag/4.png", name: "Brand 4" },
//     { id: 5, icon: "/Assets/flag/5.png", name: "Brand 5" },
//     { id: 6, icon: "/Assets/flag/6.png", name: "Brand 6" },
//     { id: 7, icon: "/Assets/flag/7.png", name: "Brand 7" },
//     { id: 8, icon: "/Assets/flag/8.png", name: "Brand 8" },
//   ];

//   // Animation variants
//   const containerVariants: Variants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         duration: 0.8
//       }
//     }
//   };

//   const titleVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       y: 30
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut"
//       }
//     }
//   };

//   const textVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       y: 20
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         delay: 0.3,
//         ease: "easeOut"
//       }
//     }
//   };

//   const imageVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       x: 100,
//       scale: 1.1
//     },
//     visible: {
//       opacity: 1,
//       x: 0,
//       scale: 1,
//       transition: {
//         duration: 1,
//         ease: "easeOut"
//       }
//     },
//     hover: {
//       scale: 1.05,
//       transition: {
//         duration: 0.5,
//         ease: "easeInOut"
//       }
//     }
//   };

//   const buttonVariants: Variants = {
//     hidden: {
//       opacity: 0,
//       scale: 0.9
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         delay: 0.8,
//         ease: "easeOut"
//       }
//     },
//     hover: {
//       scale: 1.05,
//       boxShadow: "0 20px 40px rgba(6, 182, 212, 0.3)",
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut"
//       }
//     },
//     tap: {
//       scale: 0.95
//     }
//   };

//   return (
//     <motion.section
//       className="bg-gray-50 py-20 px-4"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//     >
//       <div className=" rounded-4xl bg-gradient-to-br from-gray-900 via-gray-900 to-black max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-center py-10 relative overflow-hidden">

//         {/* Content Section */}
//         <motion.div
//           className="w-full lg:w-[55%] lg:mb-0 z-10"
//           variants={containerVariants}
//         >
//           <motion.h2
//             className="text-3xl font-serif  sm:text-4xl md:text-4xl lg:text-5xl font-bold text-white mb-6 text-center lg:text-left "
//             variants={titleVariants}
//           >
//             Our{" "}
//             <motion.span
//               className="bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent"
//               initial={{ backgroundPosition: "0% 50%" }}
//               whileInView={{ backgroundPosition: "100% 50%" }}
//               transition={{
//                 duration: 2,
//                 repeat: Infinity,
//                 repeatType: "reverse"
//               }}
//               style={{
//                 backgroundSize: "200% 200%"
//               }}
//             >
//               Foreign Partnership
//             </motion.span>
//           </motion.h2>

//           <motion.p
//             className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-center lg:text-left mb-8"
//             variants={textVariants}
//           >
//             Collaborating with world-renowned companies to deliver exceptional
//             solutions and drive innovation across industries worldwide.
//           </motion.p>

//           {/* Brands Grid */}
//           <motion.div
//             className="mb-8"
//             variants={containerVariants}
//           >
//             <motion.div
//               className="grid grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
//               variants={containerVariants}
//             >
//               {brands.map((brand, index) => (
//                 <motion.div
//                   key={brand.id}
//                   className="flex items-center justify-center bg-white/5 backdrop-blur-sm rounded-xl p-3 sm:p-4 shadow-lg border border-white/10 hover:border-cyan-400/30 transition-all duration-300 group relative overflow-hidden"

//                   custom={index}
//                 >

//                   <motion.div
//                     className="relative w-14 h-10 sm:w-20 sm:h-12 transition-all duration-300 z-10"

//                   >
//                     <Image
//                       src={brand.icon}
//                       alt={brand.name}
//                       fill
//                       className="object-contain "
//                       sizes="(max-width: 640px) 64px, 80px"
//                     />
//                   </motion.div>
//                 </motion.div>
//               ))}
//             </motion.div>
//           </motion.div>

//           {/* CTA Button */}
//           <motion.div
//             className="text-center lg:text-left"
//             variants={buttonVariants}
//           >
//               {/* <Link href="#services" passHref>
//                 <motion.button
//                   className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-600 overflow-hidden"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   <motion.div
//                     className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
//                     initial={{ x: "-100%" }}
//                     whileHover={{ x: "100%" }}
//                     transition={{ duration: 0.8 }}
//                   />

//                   <span className="relative z-10">Explore Our Services</span>
//                 </motion.button>
//               </Link> */}
//           </motion.div>
//         </motion.div>

//         {/* Image Section */}
//         <motion.div
//           className="w-full lg:w-[45%] flex items-center justify-center mt-8 lg:mt-0 z-10"
//           variants={imageVariants}
//         >
//           <motion.div
//             className="relative w-full max-w-2xl h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl"
//             whileHover="hover"
//           >
//             {/* Image Container with Glow */}
//             <motion.div
//               className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
//               whileHover={{ opacity: 0.3 }}
//             />

//             <Image
//               src="/Assets/map.png"
//               alt="Global Network"
//               fill
//               className="object-contain"
//               sizes="(max-width: 1024px) 100vw, 45vw"
//             />
//           </motion.div>
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// }

// export default GlobalNetworks;

"use client";
import React from "react";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

function GlobalNetworks() {
  const partners = [
    {
      id: 1,
      image: "/Assets/globalpartner/1.png",
      name: "BEYOGLU INTERNATIONAL SPEDITION GmbH, HAMBURG",
      address: "BUROANSCHRIFT, WENDENSTRASSE 279, DE-20537, HAMBURG, GERMANY",
      telephone: "+494088145237",
      web: "https://www.beyoglu-spedition.de",
    },
    {
      id: 2,
      image: "/Assets/globalpartner/2.png",
      name: "American Shiping Line (Herein after ASL)",
      address: "2E, VALLEY BLVD.,#200 B, ALHAMBRA, CA 91801, USA",
    },
    {
      id: 3,
      image: "/Assets/globalpartner/3.png",
      name: "Smart Logistics Co. Ltd. (Korea) (SLCL)",
      address: "2F, 25, 40 Gil, Hangangdaero, Yongsan-Gu, Seoul, Korea (04382)",
    },
    {
      id: 4,
      image: "/Assets/globalpartner/4.png",
      name: "INNO GLOBAL LOGISTICS (M)",
      address:
        "SND BHD NO. 31B, TINGKAT DUA, JALAN JELAI 10/KS1, TELOK GADONG BESAR, 42000 PORT KLANG, SELANGOR, MALAYSIA",
    },
    {
      id: 5,
      image: "/Assets/globalpartner/5.png",
      name: "MULTI CARGO EXPRESS SDN. BHD",
      address:
        "No. 28 & 30, Jalan Persiaran jubli Perak 22/1, Section 22, 40400 Shah Alam, Selangor, Malaysia.",
    },
    {
      id: 6,
      image: "/Assets/globalpartner/6.png",
      name: "Freight Links express (Thailand) Co. Ltd",
      address:
        "507/321 Freight Links Building, Soi Sathu Pradit 31(Nakorn Thai Soi 4), Sathu Pradit Road, Chongnonsi, Yannawa, Bangkok 10120, Thailand",
      telephone: "+66-22102888",
      email: "vichai@freightlinks.co.th",
    },
    {
      id: 7,
      image: "/Assets/globalpartner/7.png",
      name: "Shenzhen Sino-Ocean International Transportation Ltd.",
      address:
        "4F, West Block, Building 428, No. 43, Bagua Road, Futian District Shenzhen, China",
      telephone: "+8675561308515",
      email: "sales301@sinooceancn.com",
    },
    {
      id: 8,
      image: "/Assets/globalpartner/8.png",
      name: "GREENLORD RESOURCES LIMITED",
      address: "7IPAYE CLOSE, IDIMU, BOX 2670 APARA LAGOS, NIGERIA",
      telephone: "+2348181640066, +2348022778137",
      email: "info@greenlordlted.com, greenseedmail@gmail.com",
      web: "https://www.greenlordltd.com",
    },
  ];

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.8,
      },
    },
  };

  const titleVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.15)",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  // Function to handle website clicks
  const handleWebsiteClick = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.section
      className="bg-blue-50 py-20 px-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div className="text-center mb-16" variants={containerVariants}>
          <motion.h2
            className="text-4xl leading-tight pb-2 md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-800 to-blue-600 font-serif bg-clip-text text-transparent mb-6"
            variants={titleVariants}
          >
            <motion.span
              className=""
              initial={{ backgroundPosition: "0% 50%" }}
              whileInView={{ backgroundPosition: "100% 50%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              <div className="mx-auto w-36 h-30 p-1 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
                <Image
                  src="/Assets/trs-logo.png" // Add your values image
                  alt="Our Values"
                  width={240}
                  height={24}
                  className="object-contain"
                />
              </div>
              Our Foreign Counterpart
            </motion.span>
          </motion.h2>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          {partners.map((partner) => (
            <motion.div
              key={partner.id}
              className="bg-gradient-to-bl from-gray-900 to-blue-900 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
              variants={cardVariants}
              whileHover="hover"
            >
              {/* Company Image - Top Section */}
              <div className="flex justify-center mb-6">
                <div className="relative w-40 h-26 rounded-xl">
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    fill
                    className="object-contain  rounded-xl"
                    sizes="180px"
                  />
                </div>
              </div>

              {/* Company Name */}
              <h3 className="text-lg font-bold text-white mb-4 text-center group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                {partner.name}
              </h3>

              {/* Address */}
              <div className="mb-6">
                <p className="text-base text-white leading-relaxed whitespace-pre-line">
                  {partner.address}
                </p>
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                {partner.telephone && (
                  <div className="flex items-start">
                    <span className="text-sm text-white font-semibold min-w-[80px]">
                      PHONE:
                    </span>
                    <span className="text-sm text-white">
                      {partner.telephone}
                    </span>
                  </div>
                )}

                {partner.email && (
                  <div className="flex items-start">
                    <span className="text-sm text-white font-semibold min-w-[80px]">
                      EMAIL:
                    </span>
                    <span className="text-sm text-white break-all">
                      {partner.email}
                    </span>
                  </div>
                )}

                {partner.web && (
                  <div className="flex items-start">
                    <span className="text-sm text-white font-semibold min-w-[80px]">
                      WEB:
                    </span>
                    <button
                      onClick={() => handleWebsiteClick(partner.web!)}
                      className="text-sm text-blue-100 font-semibold group-hover:text-blue-700 transition-colors duration-300 hover:underline cursor-pointer text-left break-all"
                    >
                      {partner.web.replace("https://", "")}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

export default GlobalNetworks;
