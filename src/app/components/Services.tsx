// "use client";
// import React from "react";
// import { motion, Variants } from "framer-motion";
// import { ArrowUpRight, Check } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// const Services: React.FC = () => {
// const services = [
//   {
//     title: "World-wide Courier Service",
//     subtitle: "Reliable Shipping Across Borders",
//     description:
//       "Delivering your parcels swiftly and safely, whether local or international, with full tracking and customer support.",
//     image: "/Assets/services/6.jpg",
//     features: [
//       "Express delivery with real-time tracking",
//       "Secure handling and packaging",
//       "Global network coverage",
//     ],
//     slug: "worldwide-courier-service",
//     color: "#1447e6",
//   },
//   {
//     title: "Importer, Exporter & Supplier",
//     subtitle: "Seamless Global Trade Solutions",
//     description:
//       "Facilitating international trade with trusted sourcing, procurement, and supply chain management solutions for businesses worldwide.",
//     image: "/Assets/services/3.jpg",
//     features: [
//       "Reliable sourcing from global markets",
//       "Efficient import/export compliance",
//       "Optimized supply chain solutions",
//     ],
//     slug: "importer-exporter-supplier",
//     color: "#1447e6",
//   },
//   {
//     title: "Freight Forwarding",
//     subtitle: "Efficient Cargo Management",
//     description:
//       "Managing your shipments end-to-end, ensuring timely delivery, customs clearance, and cost-effective logistics solutions.",
//     image: "/Assets/services/2.jpg",
//     features: [
//       "Door-to-door freight solutions",
//       "Customs documentation and clearance",
//       "Flexible transport options by air, sea, or land",
//     ],
//     slug: "freight-forwarding",
//     color: "#1447e6",
//   },
//   {
//     title: "Govt Authorised Customs C&F Agent",
//     subtitle: "Certified Customs Handling",
//     description:
//       "Authorized to handle your imports and exports with full compliance, minimizing delays and ensuring smooth customs clearance.",
//     image: "/Assets/services/1.jpg",
//     features: [
//       "Certified customs clearance services",
//       "Expert documentation handling",
//       "Minimization of import/export delays",
//     ],
//     slug: "customs-clearing-forwarding",
//     color: "#1447e6",
//   },
//   {
//     title: "Indentor & Outsourcing",
//     subtitle: "Comprehensive Procurement Support",
//     description:
//       "Providing end-to-end procurement and outsourcing solutions to streamline your business operations and supply chain efficiency.",
//     image: "/Assets/services/5.jpg",
//     features: [
//       "Vendor selection and management",
//       "Cost-effective procurement solutions",
//       "Customized outsourcing services",
//     ],
//     slug: "indentor-and-outsourcing",
//     color: "#1447e6",
//   },
//   {
//     title: "Transportation & Logistics",
//     subtitle: "Integrated Supply Chain Solutions",
//     description:
//       "Delivering reliable transportation and logistics services tailored to your business needs, from manufacturing to distribution.",
//     image: "/Assets/services/4.jpg",
//     features: [
//       "End-to-end logistics planning",
//       "Timely and secure transportation",
//       "Fleet and route optimization",
//     ],
//     slug: "transportation",
//     color: "#1447e6",
//   },
// ];

//   const containerVariants: Variants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         duration: 0.8,
//       },
//     },
//   };

//   const cardVariants: Variants = {
//     hidden: { opacity: 0, y: 50, x: -20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       x: 0,
//       transition: {
//         duration: 0.7,
//         ease: "easeOut",
//       },
//     },
//     hover: {
//       y: -12,
//       scale: 1.02,
//       rotateY: 2,
//       transition: {
//         duration: 0.4,
//         ease: "easeInOut",
//       },
//     },
//   };

//   const titleVariants: Variants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.8,
//         ease: "easeOut",
//       },
//     },
//   };

//   const textVariants: Variants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.6,
//         delay: 0.3,
//         ease: "easeOut",
//       },
//     },
//   };
//   const featureVariants: Variants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.5,
//         ease: "easeOut",
//       },
//     },
//   };

//   const buttonVariants: Variants = {
//     hidden: { opacity: 0, scale: 0.8 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       transition: {
//         duration: 0.5,
//         delay: 0.5,
//         ease: "easeOut",
//       },
//     },
//     hover: {
//       scale: 1.05,
//       transition: {
//         duration: 0.3,
//         ease: "easeInOut",
//       },
//     },
//     tap: { scale: 0.9 },
//   };

//   const checkVariants: Variants = {
//     hidden: { scale: 0, opacity: 0 },
//     visible: {
//       scale: 1,
//       opacity: 1,
//       transition: {
//         duration: 0.4,
//         ease: "backOut",
//       },
//     },
//     hover: {
//       scale: 1.2,
//       transition: { duration: 0.2 },
//     },
//   };

//   return (
//     <motion.section
//       className="relative pt-20 overflow-hidden"
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, margin: "-50px" }}
//       variants={containerVariants}
//     >
//       {/* Background */}
//       <div className="absolute inset-0 bg-[#032330]" />
//       <div className="absolute inset-0 bg-[url('/Assets/bg-pattern.png')] bg-cover bg-center bg-no-repeat opacity-100" />

//       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Header */}
//         <motion.div className="text-center pb-16" variants={containerVariants}>
//           <motion.h2
//             className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-serif tracking-wide leading-tight"
//             variants={titleVariants}
//           >
//             Our Services
//           </motion.h2>
//           <motion.p
//             className="text-white text-xl leading-relaxed max-w-5xl mx-auto"
//             variants={textVariants}
//           >
//             We offer comprehensive transportation and logistics services
//             designed to move your business forward.
//           </motion.p>
//         </motion.div>

//         {/* Services Grid */}
//         <motion.div
//           className="grid grid-cols-1 lg:grid-cols-2 gap-8"
//           variants={containerVariants}
//         >
//           {services.map((service, index) => (
//             <motion.div
//               key={index}
//               className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-300"
//               variants={cardVariants}
//               whileHover="hover"
//               custom={index}
//             >
//               <div className="flex flex-col-reverse md:flex-row h-full relative z-10">
//                 {/* Content */}
//                 <div className="flex-1 p-8">
//                   <motion.h3
//                     className="text-2xl font-bold text-gray-900 mb-3"
//                     initial={{ opacity: 0, x: -20 }}
//                     whileInView={{ opacity: 1, x: 0 }}
//                     transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
//                     viewport={{ once: true }}
//                   >
//                     {service.title}
//                   </motion.h3>

//                   <motion.p
//                     className="text-gray-600 mb-6 leading-relaxed"
//                     initial={{ opacity: 0 }}
//                     whileInView={{ opacity: 1 }}
//                     transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
//                     viewport={{ once: true }}
//                   >
//                     {service.description}
//                   </motion.p>

//                   {/* Features */}
//                   <motion.div
//                     className="space-y-3 mb-8"
//                     variants={containerVariants}
//                   >
//                     {service.features.map((feature, featureIndex) => (
//                       <motion.div
//                         key={featureIndex}
//                         className="flex items-center gap-3"
//                         variants={featureVariants}
//                         initial="hidden"
//                         whileInView="visible"
//                         viewport={{ once: true }}
//                         transition={{
//                           delay: index * 0.1 + featureIndex * 0.1 + 0.7,
//                         }}
//                       >
//                         <motion.div variants={checkVariants} whileHover="hover">
//                           <Check
//                             className="w-5 h-5"
//                             strokeWidth={3}
//                             style={{ color: service.color }}
//                           />
//                         </motion.div>
//                         <span className="text-gray-700">{feature}</span>
//                       </motion.div>
//                     ))}
//                   </motion.div>

//                   {/* Button */}
//                   <motion.div
//                     variants={buttonVariants}
//                     whileHover="hover"
//                     whileTap="tap"
//                   >
//                     <Link href={`/our-services/${service.slug}`}>
//                       <button
//                         className="py-3 px-6 rounded-full bg-[#1447e6] shadow-2xl hover:bg-gray-50 transition-colors group/btn hover:shadow-xl border-2"
//                         style={{ borderColor: service.color }}
//                       >
//                         <motion.div
//                           animate={{ rotate: 0 }}
//                           transition={{ duration: 0.3 }}
//                           className="flex font-semibold text-white items-center justify-center group-hover/btn:text-gray-700"
//                         >
//                           See More
//                           <ArrowUpRight className="w-6 h-6 ml-2 group-hover/btn:scale-110 transition-transform" />
//                         </motion.div>
//                       </button>
//                     </Link>
//                   </motion.div>
//                 </div>

//                 {/* Image */}
//                 <motion.div
//                   className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden"
//                   style={{
//                     background: service.color,
//                     clipPath:
//                       window.innerWidth >= 768
//                         ? "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)"
//                         : "none",
//                   }}
//                 >
//                   <Image
//                     src={service.image}
//                     alt={service.title}
//                     width={500}
//                     height={300}
//                     className="w-full h-full object-cover"
//                   />
//                 </motion.div>
//               </div>

//               {/* Hover Glow */}
//               <motion.div
//                 className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-400/5 to-blue-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
//                 whileHover={{ opacity: 1 }}
//               />
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Decorative Line */}
//         <motion.div
//           className="flex justify-center mt-16"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.5 }}
//           viewport={{ once: true }}
//         >
//           <motion.div
//             className="w-48 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full"
//             animate={{
//               scaleX: [0.7, 1.3, 0.7],
//               opacity: [0.4, 1, 0.4],
//             }}
//             transition={{
//               duration: 3,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//           />
//         </motion.div>
//       </div>
//     </motion.section>
//   );
// };

// export default Services;

"use client";
import React, { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Services: React.FC = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const services = [
    {
      title: "Worldwide Freight Forwarding",
      subtitle: "Efficient Cargo Management",
      description:
        "Managing your shipments end-to-end, ensuring timely delivery, customs clearance, and cost-effective logistics solutions.",
      image: "/Assets/services/2.jpg",
      features: [
        "Door To Door",
        "Port To Door",
        "Port To Customer/Agent",
        "Supplier Door To Customer/Agent Port",
      ],
      slug: "freight-forwarding",
      color: "#1447e6",
    },
    {
      title: "Worldwide Courier Service (Domestic & International)",
      subtitle: "Reliable Shipping Across Borders",
      description:
        "Delivering your parcels swiftly and safely, whether local or international, with full tracking and customer support.",
      image: "/Assets/services/6.jpg",
      features: [
        "Door To Door",
        "Port To Door",
        "Port To Customer/Agent",
        "Supplier Door To Customer/Agent Port",
      ],
      slug: "worldwide-courier-service",
      color: "#1447e6",
    },
    {
      title: "Govt. Authorised Customs Clearing & Forwarding Agent.",
      subtitle: "Certified Customs Handling",
      description:
        "Authorized to handle your imports and exports with full compliance, Fast delivery and ensuring smooth customs clearance.",
      image: "/Assets/services/1.jpg",
      features: [
        "Custom House (Dhaka, Chattogram, Mongla, Benapole, Pangaon)",
        "EPZ (Dhaka, Adamjee, Cumilla, Chattogram)",
        " I.C.D."
      ],
      slug: "Customs-Clearing-Forwarding",
      color: "#1447e6",
    },
    {
      title: "Indentor",
      subtitle: "Comprehensive Procurement Support",
      description:
        "Providing end-to-end procurement and outsourcing solutions to streamline your business operations and supply chain efficiency.",
      image: "/Assets/services/Indentor.webp",
      features: [
        "Road",
        "Construction",
        "Property Deveoper",
      ],
      slug: "Indentor-&-Out-Sourcing",
      color: "#1447e6",
    },
    {
      title: "Outsourcing",
      subtitle: "Comprehensive Procurement Support",
      description:
        "Providing end-to-end procurement and outsourcing solutions to streamline your business operations and supply chain efficiency.",
      image: "/Assets/services/5.jpg",
      features: [
        // "Vendor selection and management",
        // "Cost-effective procurement solutions",
        // "Customized outsourcing services",
      ],
      slug: "Indentor-&-Out-Sourcing",
      color: "#1447e6",
    },
    {
      title:
        "Importer, Exporter & Supplier",
      subtitle: "Seamless Global Trade Solutions",
      description:
        "Facilitating international trade with trusted sourcing, procurement, and supply chain management solutions for businesses worldwide.",
      image: "/Assets/services/3.jpg",
      features: [
        // "Reliable sourcing from global markets",
        // "Efficient import/export compliance",
        // "Optimized supply chain solutions",
      ],
      slug: "Importar-Exporter-Supplier",
      color: "#1447e6",
    },
    {
      title:
        "Our Brand TRS GROUP Readymade Garments and Others",
      subtitle: "Seamless Global Trade Solutions",
      description:
        "Facilitating international trade with trusted sourcing, procurement, and supply chain management solutions for businesses worldwide.",
      image: "/Assets/cloth/15.jpg",
      features: [
        // "Reliable sourcing from global markets",
        // "Efficient import/export compliance",
        // "Optimized supply chain solutions",
      ],
      slug: "Importar-Exporter-Supplier",
      color: "#1447e6",
    },
    {
      title: "Transportation",
      subtitle: "Integrated Supply Chain Solutions",
      description:
        "Delivering reliable transportation and logistics services tailored to your business needs, from manufacturing to distribution.",
      image: "/Assets/services/4.jpg",
      features: [
        // "End-to-end logistics planning",
        // "Timely and secure transportation",
        // "Fleet and route optimization",
      ],
      slug: "Transportion",
      color: "#1447e6",
    },
  ];
  // Motion variants (unchanged)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, duration: 0.8 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50, x: -20 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
    hover: {
      y: -12,
      scale: 1.02,
      rotateY: 2,
      transition: { duration: 0.4, ease: "easeInOut" },
    },
  };

  const titleVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  // const textVariants: Variants = {
  //   hidden: { opacity: 0, y: 20 },
  //   visible: {
  //     opacity: 1,
  //     y: 0,
  //     transition: { duration: 0.6, delay: 0.3, ease: "easeOut" },
  //   },
  // };
  // const featureVariants: Variants = {
  //   hidden: { opacity: 0, x: -20 },
  //   visible: {
  //     opacity: 1,
  //     x: 0,
  //     transition: { duration: 0.5, ease: "easeOut" },
  //   },
  // };
  const buttonVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 0.5, ease: "easeOut" },
    },
    hover: { scale: 1.05, transition: { duration: 0.3, ease: "easeInOut" } },
    tap: { scale: 0.9 },
  };
  // const checkVariants: Variants = {
  //   hidden: { scale: 0, opacity: 0 },
  //   visible: {
  //     scale: 1,
  //     opacity: 1,
  //     transition: { duration: 0.4, ease: "backOut" },
  //   },
  //   hover: { scale: 1.2, transition: { duration: 0.2 } },
  // };

  return (
    <motion.section
      className="relative pt-20 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={containerVariants}
      id="services"
    >
      {/* Background  032330*/}
      <div className="absolute inset-0 bg-gradient-to-bl from-gray-900 to-blue-900" />
      <div className="absolute inset-0 bg-[url('/Assets/bg-pattern.png')] bg-contain bg-center bg-repeat opacity-100" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div className="text-center" variants={containerVariants}>
          <motion.h2
            className="mb-6 text-4xl lg:text-5xl xl:text-6xl font-bold text-white font-serif tracking-wide leading-tight"
            variants={titleVariants}
          >
            <div className="mx-auto w-36 h-30 p-1 bg-white rounded-xl border border-emerald-100/60 flex items-center justify-center transition-all duration-500 shadow-xl">
              <Image
                src="/Assets/trs-logo.png" 
                alt="Our Values"
                width={240}
                height={24}
                className="object-contain"
              />
            </div>
            Our Services
          </motion.h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden transition-all duration-300"
              variants={cardVariants}
              whileHover="hover"
              custom={index}
            >
              <div className="flex flex-col-reverse md:flex-row h-full  relative z-10">
                {/* Content */}
                <div className="flex-1 items-center justify-center p-8">
                  <motion.h3
                    className="text-2xl font-medium text-gray-900 mb-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                    viewport={{ once: true }}
                  >
                    {service.title}
                  </motion.h3>

                  {/* <motion.p
                    className="text-gray-600 mb-6 leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
                    viewport={{ once: true }}
                  >
                    {service.description}
                  </motion.p> */}

                  {/* Features */}
                  <motion.div
                    className="space-y-3 mb-8"
                    variants={containerVariants}
                  >
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        className="flex items-center gap-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{
                          delay: index * 0.1 + featureIndex * 0.1 + 0.7,
                        }}
                      >
                        <motion.div  whileHover="hover">
                          <Check
                            className="w-5 h-5"
                            strokeWidth={3}
                            style={{ color: service.color }}
                          />
                        </motion.div>
                        <span className="text-gray-700">{feature}</span>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Button */}
                  <motion.div
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <Link href={`/our-services/${service.slug}`}>
                      <button
                        className="py-3 px-6 rounded-full bg-gradient-to-r from-gray-800 to-blue-600 shadow-2xl hover:bg-gray-50 transition-colors group/btn hover:shadow-xl border-2"
                        style={{ borderColor: service.color }}
                      >
                        <motion.div
                          animate={{ rotate: 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex font-semibold text-white items-center justify-center"
                        >
                          See More
                          <ArrowUpRight className="w-6 h-6 ml-2 group-hover/btn:scale-110 transition-transform" />
                        </motion.div>
                      </button>
                    </Link>
                  </motion.div>
                </div>

                {/* Image */}
                <motion.div
                  className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden"
                  style={{
                    background: service.color,
                    clipPath: isDesktop
                      ? "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)"
                      : "none",
                  }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={500}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>

              {/* Hover Glow */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-400/5 to-blue-500/0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                whileHover={{ opacity: 1 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Line */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="w-48 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent rounded-full"
            animate={{ scaleX: [0.7, 1.3, 0.7], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;
