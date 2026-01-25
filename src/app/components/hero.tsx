// "use client";
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// import { ArrowRight } from "lucide-react";
// import Link from "next/link";

// const Hero: React.FC = () => {
//   const [selectedService, setSelectedService] = useState("");
//   const [currentSlide, setCurrentSlide] = useState(0);
  
//   const backgroundImages = [
//     "/Assets/herobanner3.png",
//     "/Assets/herobanner2.png",
//     "/Assets/herobanner1.png",
//   ];

//   // Auto-change background images
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
//     }, 5000); // Change every 5 seconds

//     return () => clearInterval(interval);
//   }, [backgroundImages.length]);

//   const services = [
//     { href: "worldwide-courier-service", name: "World-Wide Courier Service" },
//     { href: "Importar-Exporter-Supplier", name: "Importar, Exporter & Supplier" },
//     { href: "freight-forwarding", name: "Freight Forwarding" },
//     { href: "Customs-Clearing-Forwarding", name: "Govt Authorised Customs C&F Agent" },
//     { href: "Indentor-&-Out-Sourcing", name: "Indentor & Out Sourcing" },
//     { href: "Transportion", name: "Transportion" },
//   ];

//   return (
//     <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden">
//       <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>

//       {/* HERO SECTION */}
//       <section className="p-8 pb-12 pt-45 relative md:flex overflow-hidden min-h-screen">
//         {/* Background Image Slideshow */}
//         <div className="absolute inset-0">
//           {backgroundImages.map((image, index) => (
//             <motion.div
//               key={index}
//               className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//               style={{
//                 backgroundImage: `url('${image}')`,
//               }}
//               initial={{ opacity: 0 }}
//               animate={{ 
//                 opacity: currentSlide === index ? 1 : 0 
//               }}
//               transition={{ 
//                 duration: 1.5,
//                 ease: "easeInOut"
//               }}
//             />
//           ))}
//         </div>
        
//         <div className="absolute inset-0 bg-black/40"></div>

//         {/* Slide Indicators */}
//         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex space-x-2">
//           {backgroundImages.map((_, index) => (
//             <button
//               key={index}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 currentSlide === index ? "bg-white" : "bg-white/50"
//               }`}
//               onClick={() => setCurrentSlide(index)}
//             />
//           ))}
//         </div>

//         {/* LEFT CONTENT */}
//         <motion.div
//           className="relative md:w-[70%] p-6 flex items-center z-10"
//           initial={{ opacity: 0, x: -60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1, ease: "easeOut" }}
//         >
//           <motion.div
//             className="max-w-3xl"
//             initial="hidden"
//             animate="visible"
//             variants={{
//               hidden: {},
//               visible: {
//                 transition: {
//                   staggerChildren: 0.25,
//                 },
//               },
//             }}
//           >
//             <motion.h1
//               className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight"
//               variants={{
//                 hidden: { opacity: 0, y: 30 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 0.8 }}
//             >
//               <span
//                 className="font-ethnocentric bg-clip-text text-transparent"
//                 style={{
//                   WebkitTextFillColor: "transparent",
//                   WebkitTextStroke: "1px #fff",
//                 }}
//               >
//                 TRS GROUP{" "}
//               </span>
//               Excellence Across
//               <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
//                 Multiple Industries
//               </span>
//             </motion.h1>

//             <motion.p
//               className="text-xl text-white max-w-3xl leading-relaxed mb-8"
//               variants={{
//                 hidden: { opacity: 0, y: 20 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 1 }}
//             >
//               TRS Group is committed to delivering innovative and reliable
//               services across multiple industries. We focus on creating value,
//               ensuring safety, and providing timely solutions for all our
//               clients.
//             </motion.p>

//             <motion.div
//               className="flex flex-col sm:flex-row gap-4"
//               variants={{
//                 hidden: { opacity: 0, y: 20 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 1, delay: 0.5 }}
//             >
//               <Link
//                 href="#services"
//                 className="inline-flex items-center justify-center bg-sky-500 text-white font-semibold px-8 py-4 rounded-lg hover:bg-sky-600 transition-all duration-200 shadow-lg shadow-sky-500/25"
//               >
//                 Explore Services
//                 <ArrowRight className="ml-2 w-5 h-5" />
//               </Link>
//               <Link
//                 href="#companies"
//                 className="inline-flex items-center justify-center border border-white/30 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
//               >
//                 Our Companies
//               </Link>
//             </motion.div>

//             {/* STATS BAR */}
//             <motion.div
//               className="relative bg-white/10 backdrop-blur-md border-t border-white/20 mt-6 rounded-xl"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1, ease: "easeOut" }}
//               viewport={{ once: true }}
//             >
//               <div className="container mx-auto px-4 md:px-6">
//                 <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-8">
//                   {[
//                     { number: "20+", label: "Countries Served" },
//                     { number: "50k+", label: "Annual Deliveries" },
//                     { number: "24/7", label: "Customer Support" },
//                     { number: "100%", label: "On-Time Delivery" },
//                   ].map((stat, index) => (
//                     <motion.div
//                       key={index}
//                       className="text-center"
//                       initial={{ opacity: 0, y: 20 }}
//                       whileInView={{ opacity: 1, y: 0 }}
//                       transition={{
//                         duration: 0.8,
//                         delay: index * 0.2,
//                       }}
//                     >
//                       <div className="text-2xl md:text-3xl font-bold text-white">
//                         {stat.number}
//                       </div>
//                       <div className="text-sm text-slate-300 mt-1">
//                         {stat.label}
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         </motion.div>

//         {/* RIGHT SERVICES PANEL */}
//         <motion.div
//           className="relative md:w-[30%] flex flex-col items-center justify-center z-10"
//           initial={{ opacity: 0, x: 60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1.2, ease: "easeOut" }}
//         >
//           <motion.div
//             className="bg-white px-20 text-center py-2 mt-10 rounded-t-2xl flex justify-center items-center gap-2"
//             initial={{ y: -20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ duration: 0.6, delay: 1 }}
//           >
//             <h2 className="text-gray-800 font-medium text-xl">Our Services</h2>
//             <ArrowRight className="ml-2 w-5 h-5 text-gray-800" />
//           </motion.div>

//           <motion.div
//             className="w-full max-w-md bg-white/5 backdrop-blur-[35px] border border-white/10"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 1.5, delay: 1 }}
//           >
//             {services.map((service, index) => (
//               <motion.div
//                 key={index}
//                 className="relative"
//                 whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
//               >
//                 <input
//                   type="radio"
//                   id={`service-${index}`}
//                   name="service"
//                   value={service.href}
//                   checked={selectedService === service.href}
//                   onChange={() => setSelectedService(service.href)}
//                   className="hidden"
//                 />
//                 <label
//                   htmlFor={`service-${index}`}
//                   className="flex items-center gap-2 px-6 py-4 transition-all duration-300 ease-in-out hover:bg-sky-400 cursor-pointer group"
//                 >
//                   <div
//                     className={`w-2 h-2 rounded-full transition-all duration-300 ease-in-out ${
//                       selectedService === service.href
//                         ? "bg-sky-500"
//                         : "bg-sky-500 group-hover:bg-white"
//                     }`}
//                   ></div>
//                   <Link
//                     href={`/our-services/${service.href}`}
//                     className="text-white text-base sm:text-lg font-medium transition-all duration-300 ease-in-out group-hover:text-white flex-1"
//                   >
//                     {service.name}
//                   </Link>
//                 </label>
//               </motion.div>
//             ))}
//           </motion.div>
//         </motion.div>
//       </section>
//     </section>
//   );
// };

// export default Hero;




"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ClientSection from "./ClientSection";
const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const backgroundImages = [
    "/Assets/hero/3.png",
    "/Assets/hero/2.png",
    "/Assets/hero/1.png",
  ];

  // Auto-change background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  return (
    <section className="relative bg-white text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden  flex flex-col">
        {/* Background Image Slideshow */}
        <div className="absolute inset-0">
          {backgroundImages.map((image, index) => (
            <motion.div
              key={index}
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('${image}')`,
              }}
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: currentSlide === index ? 1 : 0 
              }}
              transition={{ 
                duration: 1.5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Slide Indicators */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2 ">
          {backgroundImages.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentSlide === index ? "bg-white" : "bg-white/50"
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>


        {/* MAIN CONTENT - CENTERED */}
        {/* <div className="flex-1 flex items-center justify-center relative z-10">
          <motion.div
            className="w-full max-w-7xl px-6 pb-8 text-center"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.25,
                  },
                },
              }}
            >
              <motion.h1
                className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight mb-3"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8 }}
              >
                Excellence Across{" "}
                <span className="bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
                  Multiple Industries
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-white max-w-7xl mx-auto leading-relaxed mb-4"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 1 }}
              >
                TRS Group is committed to delivering innovative and reliable
                services across multiple industries. We focus on creating value,
                ensuring safety, and providing timely solutions for all our
                clients.
              </motion.p>
            </motion.div>
          </motion.div>
        </div> */}
        <ClientSection/>
      </section>
    </section>
  );
};

export default Hero;