// "use client";
// import React, { useState, useEffect } from "react";
// import { motion } from "framer-motion";
// // import { ArrowRight } from "lucide-react";
// // import Link from "next/link";

// const Hero: React.FC = () => {
//   // const [selectedService, setSelectedService] = useState("");
//   const [currentSlide, setCurrentSlide] = useState(0);

//   const backgroundImages = [
//     "/Assets/founder slide/1.png",
//     "/Assets/founder slide/2.png",
//     "/Assets/founder slide/3.png",
//     "/Assets/founder slide/4.png",
//     "/Assets/founder slide/5.png",
//     "/Assets/founder slide/6.png",
//     "/Assets/founder slide/7.png",
//   ];

//   // Auto-change background images
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % backgroundImages.length);
//     }, 5000); // Change every 5 seconds

//     return () => clearInterval(interval);
//   }, [backgroundImages.length]);

//   return (
//     <section className="pt-30 bg-blue-50 relative  overflow-hidden">
//       <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]"></div>

//       {/* HERO SECTION */}
//       <section className="p-8 pb-12 relative md:flex overflow-hidden min-h-screen">
//         {/* Background Image Slideshow */}
//         <div className="absolute inset-0 ">
//           {backgroundImages.map((image, index) => (
//             <motion.div
//               key={index}
//               className="absolute inset-0 bg-contain bg-center bg-no-repeat "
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

//         <div className="absolute inset-0 bg-"></div>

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
//           className="relative md:w-[100%] p-6 flex items-center z-10"
//           initial={{ opacity: 0, x: -60 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 1, ease: "easeOut" }}
//         >
//           <motion.div
//             className=""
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
import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const slides = [
    {
      desktop: "/Assets/founder slide/1.png",
      mobile: "/Assets/founder slide/mobile/1.png",
      alt: "Hero Banner 1",
    },
    {
      desktop: "/Assets/founder slide/2.png",
      mobile: "/Assets/founder slide/mobile/2.png",
      alt: "Hero Banner 2",
    },
    {
      desktop: "/Assets/founder slide/3.png",
      mobile: "/Assets/founder slide/mobile/3.png",
      alt: "Hero Banner 3",
    },
    {
      desktop: "/Assets/founder slide/4.png",
      mobile: "/Assets/founder slide/mobile/4.png",
      alt: "Hero Banner 4",
    },
    {
      desktop: "/Assets/founder slide/5.png",
      mobile: "/Assets/founder slide/mobile/5.png",
      alt: "Hero Banner 5",
    },
    {
      desktop: "/Assets/founder slide/6.png",
      mobile: "/Assets/founder slide/mobile/6.png",
      alt: "Hero Banner 6",
    },
    {
      desktop: "/Assets/founder slide/7.png",
      mobile: "/Assets/founder slide/mobile/7.png",
      alt: "Hero Banner 7",
    },
        {
      desktop: "/Assets/about us.svg",
      mobile: "/Assets/about us.svg",
      alt: "Hero Banner 7",
    },
        {
      desktop: "/Assets/our companies.svg",
      mobile: "/Assets/our companies.svg",
      alt: "Hero Banner 7",
    },
    // services
    {
      desktop: "/Assets/Freight Forwarding .svg",
      mobile: "/Assets/Freight Forwarding .svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/courier.svg",
      mobile: "/Assets/courier.svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/Customs Clearing & Forwarding .svg",
      mobile: "/Assets/Customs Clearing & Forwarding .svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/Indentor & Outsourcing .svg",
      mobile: "/Assets/Indentor & Outsourcing .svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/import & export.svg",
      mobile: "/Assets/import & export.svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/transportation.svg",
      mobile: "/Assets/transportation.svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/client.svg",
      mobile: "/Assets/client.svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/global partner.svg",
      mobile: "/Assets/global partner.svg",
      alt: "Hero Banner 7",
    },
    {
      desktop: "/Assets/whychooseus.svg",
      mobile: "/Assets/whychooseus.svg",
      alt: "Hero Banner 7",
    },
  ];
  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);
    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  // Auto-change background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="pt-30 bg-blue-50 relative overflow-hidden">
      {/* <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px] z-0"></div> */}

      {/* HERO SECTION */}
      <section className="p-8 pb-12 relative md:flex overflow-hidden min-h-screen">
        {/* Background Image Slideshow - Lower z-index */}
        <div className="absolute inset-0 z-0">
          {slides.map((slide, index) => (
            <motion.div
              key={index}
              className="absolute inset-0 bg-contain bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('${
                  isMobile ? slide.mobile : slide.desktop
                }')`,
              }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: currentSlide === index ? 1 : 0,
              }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Overlay - Lower z-index */}
        {/* <div className="absolute inset-0 bg-black/10 z-0"></div> */}

        {/* Slide Navigation Buttons - Higher z-index */}
        <div className="absolute inset-0 flex items-center justify-between z-20 px-4 md:px-8">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="bg-black/30 hover:bg-white/50 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-300 transform hover:scale-110 group cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:text-gray-800 transition-colors" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="bg-black/30 hover:bg-white/50 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-300 transform hover:scale-110 group cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:text-gray-800 transition-colors" />
          </button>
        </div>

        {/* Slide Indicators - Higher z-index */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === index ? "bg-white" : "bg-white/50"
              } hover:bg-white/80`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* LEFT CONTENT - Higher z-index */}
        <motion.div
          className="relative md:w-[100%] p-6 flex items-center z-10"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="w-full"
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
            {/* Add your content here */}
          </motion.div>
        </motion.div>
      </section>
    </section>
  );
};

export default Hero;
