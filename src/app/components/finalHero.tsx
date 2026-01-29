// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import Image from "next/image";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import BadalPage from "./badal";
// // import BusinessCard from "./BusinessCard";
// const HeroBanner = () => {
//   return (
//     <section className="w-full h-screen relative pt-0">
//       <Swiper
//         modules={[Autoplay, Navigation, Pagination]}
//         spaceBetween={0}
//         slidesPerView={1}
//         autoplay={{
//           delay: 4000,
//           disableOnInteraction: false,
//           pauseOnMouseEnter: true,
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true,
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper h-full w-full"
//       >
//         {/* slide  */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden min-h-screen">
//               <div
//                 className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//                 style={{
//                   backgroundImage: "url('/Assets/herobanner1.png')",
//                 }}
//               />

//               <div className="absolute inset-0 bg-black/40"></div>
//               <div className="relative z-10 flex items-center justify-center min-h-screen">
//                 <div className="text-center  px-6">
//                   <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight mb-6">
//                     Excellence Across
//                     <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
//                       Multiple Industries
//                     </span>
//                   </h1>
//                   <p className="text-xl text-white max-w-5xl mx-auto leading-relaxed">
//                     TRS Group is committed to delivering innovative and reliable
//                     services across multiple industries. We focus on creating
//                     value, ensuring safety, and providing timely solutions for
//                     all our clients.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <BadalPage />
//           </div>
//         </SwiperSlide>
//         {/* Slide 1 */}
//         <SwiperSlide className="">
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/about us.svg"
//               alt="Hero Banner 1"
//               fill
//               className="object-contain"
//               priority
//             />
//             {/* <div className="absolute inset-0 bg-black/40"></div>
//             <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
//               <div className="max-w-4xl">
//                 <h1 className="text-5xl lg:text-7xl font-bold mb-6 animate-fade-in">
//                   Welcome to Our Vision
//                 </h1>
//                 <p className="text-xl lg:text-2xl mb-8 opacity-90">
//                   Leading innovation and excellence in every endeavor
//                 </p>
//                 <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105">
//                   Get Started
//                 </button>
//               </div>
//             </div> */}
//           </div>
//         </SwiperSlide>

//         {/* Slide 2 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/our companies.svg"
//               alt="Hero Banner 2"
//               fill
//               className="object-contain"
//             />
//             {/* <div className="absolute inset-0 bg-black/30"></div>
//             <div className="absolute inset-0 flex items-center justify-start text-white px-8 lg:px-20">
//               <div className="max-w-2xl">
//                 <h2 className="text-4xl lg:text-6xl font-bold mb-6">
//                   Innovative Solutions
//                 </h2>
//                 <p className="text-lg lg:text-xl mb-8 opacity-90">
//                   Transforming ideas into reality with cutting-edge technology
//                 </p>
//                 <div className="flex gap-4">
//                   <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
//                     Learn More
//                   </button>
//                   <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition">
//                     Our Services
//                   </button>
//                 </div>
//               </div>
//             </div> */}
//           </div>
//         </SwiperSlide>

//         {/* Slide 3 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/Freight Forwarding .svg"
//               alt="Hero Banner 3"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 4 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/courier.svg"
//               alt="Hero Banner 4"
//               fill
//               className="object-contain"
//             />
//           </div>

//         </SwiperSlide>

//         {/* Slide 5 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full  ">
//             <Image
//               src="/Assets/Customs Clearing & Forwarding .svg"
//               alt="Hero Banner 5"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 6 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full  ">
//             <Image
//               src="/Assets/Indentor & Outsourcing .svg"
//               alt="Hero Banner 6"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 7 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/import & export.svg"
//               alt="Hero Banner 7"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/transportation.svg"
//               alt="Hero Banner 7"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/client.svg"
//               alt="Hero Banner 7"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/global partner.svg"
//               alt="Hero Banner 7"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full h-full ">
//             <Image
//               src="/Assets/whychooseus.svg"
//               alt="Hero Banner 7"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>
//       </Swiper>

//       {/* Custom styles for Swiper */}
//       <style jsx global>{`
//         .hero-banner-swiper {
//           position: relative;
//         }

//         .hero-banner-swiper .swiper-button-next,
//         .hero-banner-swiper .swiper-button-prev {
//           color: white;
//           background: rgba(255, 255, 255, 0.2);
//           width: 50px;
//           height: 50px;
//           border-radius: 50%;
//           backdrop-filter: blur(10px);
//           transition: all 0.3s ease;
//         }

//         .hero-banner-swiper .swiper-button-next:hover,
//         .hero-banner-swiper .swiper-button-prev:hover {
//           background: rgba(255, 255, 255, 0.3);
//           transform: scale(1.1);
//         }

//         .hero-banner-swiper .swiper-button-next:after,
//         .hero-banner-swiper .swiper-button-prev:after {
//           font-size: 20px;
//           font-weight: bold;
//         }

//         .hero-banner-swiper .swiper-pagination-bullet {
//           background: white;
//           opacity: 0.5;
//           width: 12px;
//           height: 12px;
//           transition: all 0.3s ease;
//         }

//         .hero-banner-swiper .swiper-pagination-bullet-active {
//           opacity: 1;
//           background: white;
//           transform: scale(1.2);
//         }

//         .hero-banner-swiper .swiper-pagination {
//           bottom: 20px !important;
//         }

//         /* Animation for fade-in effect */
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fade-in {
//           animation: fade-in 1s ease-out;
//         }

//         /* Responsive adjustments */
//         @media (max-width: 768px) {
//           .hero-banner-swiper .swiper-button-next,
//           .hero-banner-swiper .swiper-button-prev {
//             width: 40px;
//             height: 40px;
//           }

//           .hero-banner-swiper .swiper-button-next:after,
//           .hero-banner-swiper .swiper-button-prev:after {
//             font-size: 16px;
//           }

//           .hero-banner-swiper .swiper-pagination-bullet {
//             width: 8px;
//             height: 8px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default HeroBanner;

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import Image from "next/image";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import BadalPage from "./badal";

// const HeroBanner = () => {
//   return (
//     <section className="w-full relative pt-0">
//       <Swiper
//         modules={[Autoplay, Navigation, Pagination]}
//         spaceBetween={0}
//         slidesPerView={1}
//         autoplay={{
//           delay: 4000,
//           disableOnInteraction: false,
//           pauseOnMouseEnter: true,
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true,
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper w-full"
//       >
//         {/* Slide 0 - Gradient Section */}
//         <SwiperSlide>
//           <div className="relative w-full aspect-video">
//             <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden w-full h-full">
//               <div
//                 className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//                 style={{
//                   backgroundImage: "url('/Assets/herobanner1.png')",
//                 }}
//               />

//               <div className="absolute inset-0 bg-black/40"></div>

//               <div className="relative z-10 flex items-center justify-center h-full">
//                 <div className="text-center px-6">
//                   <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight mb-6">
//                     Excellence Across
//                     <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
//                       Multiple Industries
//                     </span>
//                   </h1>

//                   <p className="text-xl text-white max-w-5xl mx-auto leading-relaxed">
//                     TRS Group is committed to delivering innovative and reliable
//                     services across multiple industries. We focus on creating value,
//                     ensuring safety, and providing timely solutions for all our clients.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </SwiperSlide>

//         {/* Slide 1 */}
//         <SwiperSlide>
//           <div className="relative w-full aspect-video">
//             <BadalPage />
//           </div>
//         </SwiperSlide>

//         {/* IMAGE SLIDES (ALL FIXED WITH aspect-video) */}
//         {[
//             "/Assets/founder slide/1.png",
//           "/Assets/about us.svg",
//           "/Assets/our companies.svg",
//           "/Assets/Freight Forwarding .svg",
//           "/Assets/courier.svg",
//           "/Assets/Customs Clearing & Forwarding .svg",
//           "/Assets/Indentor & Outsourcing .svg",
//           "/Assets/import & export.svg",
//           "/Assets/transportation.svg",
//           "/Assets/client.svg",
//           "/Assets/global partner.svg",
//           "/Assets/whychooseus.svg",
//         ].map((src, i) => (
//           <SwiperSlide key={i}>
//             <div className="relative w-full aspect-video">
//               <Image
//                 src={src}
//                 alt={`Hero Banner ${i + 1}`}
//                 fill
//                 className="object-contain"
//                 priority={i === 0}
//               />
//             </div>
//           </SwiperSlide>

//         ))}
//       </Swiper>

//       {/* Custom Swiper Styles */}
//   <style jsx global>{`
//     .hero-banner-swiper {
//       position: relative;
//     }

//     .hero-banner-swiper .swiper-button-next,
//     .hero-banner-swiper .swiper-button-prev {
//       color: white;
//       background: rgba(255, 255, 255, 0.2);
//       width: 50px;
//       height: 50px;
//       border-radius: 50%;
//       backdrop-filter: blur(10px);
//       transition: all 0.3s ease;
//     }

//     .hero-banner-swiper .swiper-button-next:hover,
//     .hero-banner-swiper .swiper-button-prev:hover {
//       background: rgba(255, 255, 255, 0.3);
//       transform: scale(1.1);
//     }

//     .hero-banner-swiper .swiper-button-next:after,
//     .hero-banner-swiper .swiper-button-prev:after {
//       font-size: 20px;
//       font-weight: bold;
//     }

//     .hero-banner-swiper .swiper-pagination-bullet {
//       background: white;
//       opacity: 0.5;
//       width: 12px;
//       height: 12px;
//       transition: all 0.3s ease;
//     }

//     .hero-banner-swiper .swiper-pagination-bullet-active {
//       opacity: 1;
//       background: white;
//       transform: scale(1.2);
//     }

//     .hero-banner-swiper .swiper-pagination {
//       bottom: 20px !important;
//     }

//     @media (max-width: 768px) {
//       .hero-banner-swiper .swiper-button-next,
//       .hero-banner-swiper .swiper-button-prev {
//         width: 40px;
//         height: 40px;
//       }

//       .hero-banner-swiper .swiper-button-next:after,
//       .hero-banner-swiper .swiper-button-prev:after {
//         font-size: 16px;
//       }

//       .hero-banner-swiper .swiper-pagination-bullet {
//         width: 8px;
//         height: 8px;
//       }
//     }
//   `}</style>
//     </section>
//   );
// };

// export default HeroBanner;

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import Image from "next/image";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import BadalPage from "./badal";

// const HeroBanner = () => {
//   return (
//     <section className="w-full relative pt-0">
//       <Swiper
//         modules={[Autoplay, Navigation, Pagination]}
//         spaceBetween={0}
//         slidesPerView={1}
//         autoplay={{
//           delay: 4000,
//           disableOnInteraction: false,
//           pauseOnMouseEnter: true,
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true,
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper w-full"
//       >
//         {/* Slide 0 - Gradient Section */}
//         <SwiperSlide>
//           <div className="relative w-full aspect-video">
//             <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden w-full h-full">
//               <div
//                 className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//                 style={{
//                   backgroundImage: "url('/Assets/herobanner1.png')",
//                 }}
//               />

//               <div className="absolute inset-0 bg-black/40"></div>

//               <div className="relative z-10 flex items-center justify-center h-full">
//                 <div className="text-center px-6">
//                   <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight mb-6">
//                     Excellence Across
//                     <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
//                       Multiple Industries
//                     </span>
//                   </h1>

//                   <p className="text-xl text-white max-w-5xl mx-auto leading-relaxed">
//                     TRS Group is committed to delivering innovative and reliable
//                     services across multiple industries. We focus on creating value,
//                     ensuring safety, and providing timely solutions for all our clients.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </SwiperSlide>

//         {/* Slide 1 */}
//         <SwiperSlide>
//           <div className="relative w-full aspect-video">
//             <BadalPage />
//           </div>
//         </SwiperSlide>

//         {/* Fixed image slides */}
//         {[
//           "/Assets/founder slide/1.png",
//           "/Assets/about us.svg",
//           "/Assets/our companies.svg",
//           "/Assets/Freight Forwarding .svg",
//           "/Assets/courier.svg",
//           "/Assets/Customs Clearing & Forwarding .svg",
//           "/Assets/Indentor & Outsourcing .svg",
//           "/Assets/import & export.svg",
//           "/Assets/transportation.svg",
//           "/Assets/client.svg",
//           "/Assets/global partner.svg",
//           "/Assets/whychooseus.svg",
//         ].map((src, i) => (
//           <SwiperSlide key={i}>
//             <div className="relative w-full aspect-video">
//               <Image
//                 src={src}
//                 alt={`Hero Banner ${i + 1}`}
//                 fill
//                 className="object-contain" // Changed to object-cover
//                 priority={i === 0}
//               />
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* ... rest of your styles remain the same */}
//       <style jsx global>{`
//         .hero-banner-swiper {
//           position: relative;
//         }

//         .hero-banner-swiper .swiper-button-next,
//         .hero-banner-swiper .swiper-button-prev {
//           color: white;
//           background: rgba(255, 255, 255, 0.2);
//           width: 50px;
//           height: 50px;
//           border-radius: 50%;
//           backdrop-filter: blur(10px);
//           transition: all 0.3s ease;
//         }

//         .hero-banner-swiper .swiper-button-next:hover,
//         .hero-banner-swiper .swiper-button-prev:hover {
//           background: rgba(255, 255, 255, 0.3);
//           transform: scale(1.1);
//         }

//         .hero-banner-swiper .swiper-button-next:after,
//         .hero-banner-swiper .swiper-button-prev:after {
//           font-size: 20px;
//           font-weight: bold;
//         }

//         .hero-banner-swiper .swiper-pagination-bullet {
//           background: white;
//           opacity: 0.5;
//           width: 12px;
//           height: 12px;
//           transition: all 0.3s ease;
//         }

//         .hero-banner-swiper .swiper-pagination-bullet-active {
//           opacity: 1;
//           background: white;
//           transform: scale(1.2);
//         }

//         .hero-banner-swiper .swiper-pagination {
//           bottom: 20px !important;
//         }

//         @media (max-width: 768px) {
//           .hero-banner-swiper .swiper-button-next,
//           .hero-banner-swiper .swiper-button-prev {
//             width: 40px;
//             height: 40px;
//           }

//           .hero-banner-swiper .swiper-button-next:after,
//           .hero-banner-swiper .swiper-button-prev:after {
//             font-size: 16px;
//           }

//           .hero-banner-swiper .swiper-pagination-bullet {
//             width: 8px;
//             height: 8px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default HeroBanner;

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import Image from "next/image";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import BadalPage from "./badal";

// const HeroBanner = () => {
//   return (
//     <section className="w-full relative pt-0 bg-black">
//       <Swiper
//         modules={[Autoplay, Navigation, Pagination]}
//         spaceBetween={0}
//         slidesPerView={1}
//         autoplay={{
//           delay: 4000,
//           disableOnInteraction: false,
//           pauseOnMouseEnter: true,
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true,
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper w-full"
//       >
//         {/* Slide 0 - Gradient Section */}
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden w-full h-full">
//               <div
//                 className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//                 style={{
//                   backgroundImage: "url('/Assets/herobanner1.png')",
//                 }}
//               />

//               <div className="absolute inset-0 bg-black/40"></div>

//               <div className="relative z-10 flex items-center justify-center h-full min-h-[600px]">
//                 <div className="text-center px-6">
//                   <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight mb-6">
//                     Excellence Across
//                     <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
//                       Multiple Industries
//                     </span>
//                   </h1>

//                   <p className="text-xl text-white max-w-5xl mx-auto leading-relaxed">
//                     TRS Group is committed to delivering innovative and reliable
//                     services across multiple industries. We focus on creating value,
//                     ensuring safety, and providing timely solutions for all our clients.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </SwiperSlide>

//         {/* Slide 1 */}
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <BadalPage />
//           </div>
//         </SwiperSlide>

//         {/* Image Slides - FIXED */}
//         {[
//           "/Assets/about us.svg",
//           "/Assets/our companies.svg",
//           "/Assets/Freight Forwarding .svg",
//           "/Assets/courier.svg",
//           "/Assets/Customs Clearing & Forwarding .svg",
//           "/Assets/Indentor & Outsourcing .svg",
//           "/Assets/import & export.svg",
//           "/Assets/transportation.svg",
//           "/Assets/client.svg",
//           "/Assets/global partner.svg",
//           "/Assets/whychooseus.svg",
//         ].map((src, i) => (
//           <SwiperSlide key={i}>
//             <div className="relative w-full min-h-[780px]">
//               <Image
//                 src={src}
//                 alt={`Hero Banner ${i + 1}`}
//                 fill
//                 className="object-contain object-top" // Align to top, remove centering
//                 priority={i === 0}
//               />
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Custom Swiper Styles - COMPLETELY RESET */}
//       <style jsx global>{`
//         /* Complete Swiper reset - NO CENTERING */
//         .hero-banner-swiper {
//           width: 100%;
//           height: auto;
//           margin: 0;
//           padding: 0;
//         }

//         .hero-banner-swiper .swiper-wrapper {
//           display: flex;
//           width: 100%;
//           height: auto;
//           margin: 0;
//           padding: 0;
//           position: relative;
//           align-items: stretch !important; /* Force stretch instead of center */
//         }

//         .hero-banner-swiper .swiper-slide {
//           width: 100% !important;
//           height: auto !important;
//           margin: 0 !important;
//           padding: 0 !important;
//           flex-shrink: 0;
//           position: relative;
//           display: block !important; /* Remove flex display */
//         }

//         .hero-banner-swiper .swiper-slide > div {
//           width: 100% !important;
//           height: 100% !important;
//           margin: 0 !important;
//           padding: 0 !important;
//           position: relative !important;
//           display: block !important;
//         }

//         /* CRITICAL: Remove all vertical centering */
//         .hero-banner-swiper .swiper-slide {
//           align-items: stretch !important;
//           justify-content: flex-start !important;
//         }

//         /* Force images to start from top and fill container */
//         .hero-banner-swiper .swiper-slide img {
//           object-position: top !important;
//           position: absolute;
//           top: 0;
//           left: 0;
//         }

//         /* Target Next.js image wrapper */
//         .hero-banner-swiper .swiper-slide > div > span {
//           display: block !important;
//           width: 100% !important;
//           height: 100% !important;
//           position: relative !important;
//         }

//         .hero-banner-swiper .swiper-slide > div > span > img {
//           object-fit: contain !important;
//           object-position: top !important;
//         }

//         /* Remove any transform centering */
//         .hero-banner-swiper .swiper-slide {
//           transform: none !important;
//         }

//         .hero-banner-swiper .swiper-slide-active {
//           transform: none !important;
//         }

//         /* Navigation styles */
//         .hero-banner-swiper .swiper-button-next,
//         .hero-banner-swiper .swiper-button-prev {
//           color: white;
//           background: rgba(255, 255, 255, 0.2);
//           width: 50px;
//           height: 50px;
//           border-radius: 50%;
//           backdrop-filter: blur(10px);
//           transition: all 0.3s ease;
//           margin: 0;
//           top: 50%;
//           transform: translateY(-50%);
//         }

//         .hero-banner-swiper .swiper-button-next:hover,
//         .hero-banner-swiper .swiper-button-prev:hover {
//           background: rgba(255, 255, 255, 0.3);
//           transform: translateY(-50%) scale(1.1);
//         }

//         .hero-banner-swiper .swiper-button-next:after,
//         .hero-banner-swiper .swiper-button-prev:after {
//           font-size: 20px;
//           font-weight: bold;
//         }

//         /* Pagination styles */
//         .hero-banner-swiper .swiper-pagination-bullet {
//           background: white;
//           opacity: 0.5;
//           width: 12px;
//           height: 12px;
//           transition: all 0.3s ease;
//           margin: 0 4px;
//         }

//         .hero-banner-swiper .swiper-pagination-bullet-active {
//           opacity: 1;
//           background: white;
//           transform: scale(1.2);
//         }

//         .hero-banner-swiper .swiper-pagination {
//           bottom: 20px !important;
//           margin: 0;
//           padding: 0;
//         }

//         @media (max-width: 768px) {
//           .hero-banner-swiper .swiper-button-next,
//           .hero-banner-swiper .swiper-button-prev {
//             width: 40px;
//             height: 40px;
//           }

//           .hero-banner-swiper .swiper-button-next:after,
//           .hero-banner-swiper .swiper-button-prev:after {
//             font-size: 16px;
//           }

//           .hero-banner-swiper .swiper-pagination-bullet {
//             width: 8px;
//             height: 8px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default HeroBanner;

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Navigation, Pagination } from "swiper/modules";
// import Image from "next/image";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// // import BadalPage from "./badal";
// // import RafiqulIslamPage from "./RafiqulIslamPage";
// // import JahidulIslamPage from "./JahidulIslamPage";
// // import EusufAliPage from "./EusufAliPage";
// // import SiamRahmanPage from "./SiamRahmanPage";
// // import BristiDayPage from "./BristiDayPage";
// // import MayshaRahmanPage from "./MayshaRahmanPage";

// const HeroBanner = () => {
//   // Define images for desktop and mobile
//   const slideImages = [
//         {
//       desktop: "/Assets/heroslider/hero.png",
//       mobile: "/Assets/heroslider/mobile/hero.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/1.png",
//       mobile: "/Assets/heroslider/mobile/founder/1.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/2.png",
//       mobile: "/Assets/heroslider/mobile/founder/2.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/3.png",
//       mobile: "/Assets/heroslider/mobile/founder/3.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/4.png",
//       mobile: "/Assets/heroslider/mobile/founder/4.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/5.png",
//       mobile: "/Assets/heroslider/mobile/founder/5.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/6.png",
//       mobile: "/Assets/heroslider/mobile/founder/6.png"
//     },
//     {
//       desktop: "/Assets/heroslider/founder/7.png",
//       mobile: "/Assets/heroslider/mobile/founder/7.png"
//     },
//     {
//       desktop: "/Assets/heroslider/about us.png",
//       mobile: "/Assets/heroslider/mobile/about us.png"
//     },
//     {
//       desktop: "/Assets/heroslider/our companies.png",
//       mobile: "/Assets/heroslider/mobile/our companies.png"
//     },
//     {
//       desktop: "/Assets/heroslider/Freight Forwarding.png",
//       mobile: "/Assets/heroslider/mobile/Freight Forwarding.png"
//     },
//     {
//       desktop: "/Assets/heroslider/courier.png",
//       mobile: "/Assets/heroslider/mobile/courier.png"
//     },
//     {
//       desktop: "/Assets/heroslider/Customs Clearing & Forwarding.png",
//       mobile: "/Assets/heroslider/mobile/Customs Clearing & Forwarding.png"
//     },
//     {
//       desktop: "/Assets/heroslider/Indentor & Outsourcing.png",
//       mobile: "/Assets/heroslider/mobile/Indentor & Outsourcing.png"
//     },
//     {
//       desktop: "/Assets/heroslider/import & export.png",
//       mobile: "/Assets/heroslider/mobile/import & export.png"
//     },
//     {
//       desktop: "/Assets/heroslider/transportation.png",
//       mobile: "/Assets/heroslider/mobile/transportation.png"
//     },
//     {
//       desktop: "/Assets/heroslider/client.png",
//       mobile: "/Assets/heroslider/mobile/client.png"
//     },
//     {
//       desktop: "/Assets/heroslider/global partner.png",
//       mobile: "/Assets/heroslider/mobile/global partner.png"
//     },
//     {
//       desktop: "/Assets/heroslider/whychooseus.png",
//       mobile: "/Assets/heroslider/mobile/whychooseus.png"
//     },
//   ];

//   return (
//     <section className="w-full relative pt-0 bg-blue-50">
//       <Swiper
//         modules={[Autoplay, Navigation, Pagination]}
//         spaceBetween={0}
//         slidesPerView={1}
//         autoplay={{
//           delay: 4000,
//           disableOnInteraction: false,
//           pauseOnMouseEnter: true,
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true,
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper w-full"
//       >
//         {/* Slide 0 - Gradient Section */}
//         {/* <SwiperSlide >
//           <div className="relative w-full max-h-[600px]">
//             <section className="relative bg-gradient-to-br from-blue-900 via-sky-900 to-blue-800 text-white overflow-hidden w-full h-full">
//               <div
//                 className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//                 style={{
//                   backgroundImage: "url('/Assets/herobanner1.png')",
//                 }}
//               />

//               <div className="absolute inset-0 bg-black/40"></div>

//               <div className="relative z-10 flex items-center justify-center h-full max-h-[600px]">
//                 <div className="text-center px-6">
//                   <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-bold text-white leading-tight mb-6">
//                     Excellence Across
//                     <span className="block bg-gradient-to-r from-sky-300 to-blue-300 bg-clip-text text-transparent">
//                       Multiple Industries
//                     </span>
//                   </h1>

//                   <p className="text-xl text-white max-w-5xl mx-auto leading-relaxed">
//                     TRS Group is committed to delivering innovative and reliable
//                     services across multiple industries. We focus on creating value,
//                     ensuring safety, and providing timely solutions for all our clients.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </div>
//         </SwiperSlide> */}

// {/* <h1 className="text-6xl pt-6 text-center">Our Director Introduction</h1> */}
//         {/* Slide 1 */}
//         {/* <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <BadalPage />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <RafiqulIslamPage />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <JahidulIslamPage />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <EusufAliPage />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <SiamRahmanPage />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <BristiDayPage />
//           </div>
//         </SwiperSlide>
//         <SwiperSlide>
//           <div className="relative w-full min-h-[600px]">
//             <MayshaRahmanPage />
//           </div>
//         </SwiperSlide> */}

//         {/* Image Slides with Desktop/Mobile support */}
//         {slideImages.map((images, i) => (
//           <SwiperSlide key={i}>
//             <div className="relative w-full  min-h-[796px]">
//               {/* Desktop Image */}
//               <div className="hidden md:block w-full h-full">
//                 <Image
//                   src={images.desktop}
//                   alt={`Hero Banner ${i + 1}`}
//                   fill
//                   className="object-contain object-top"
//                   priority={i === 0}
//                 />
//               </div>

//               {/* Mobile Image */}
//               <div className="block md:hidden w-full h-full">
//                 <Image
//                   src={images.mobile}
//                   alt={`Hero Banner ${i + 1}`}
//                   fill
//                   className="object-contain object-top"
//                   priority={i === 0}
//                 />
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Custom Swiper Styles - COMPLETELY RESET */}
//       <style jsx global>{`
//         /* Complete Swiper reset - NO CENTERING */
//         .hero-banner-swiper {
//           width: 100%;
//           height: auto;
//           margin: 0;
//           padding: 0;
//         }

//         .hero-banner-swiper .swiper-wrapper {
//           display: flex;
//           width: 100%;
//           height: auto;
//           margin: 0;
//           padding: 0;
//           position: relative;
//           align-items: stretch !important;
//         }

//         .hero-banner-swiper .swiper-slide {
//           width: 100% !important;
//           height: auto !important;
//           margin: 0 !important;
//           padding: 0 !important;
//           flex-shrink: 0;
//           position: relative;
//           display: block !important;
//         }

//         .hero-banner-swiper .swiper-slide > div {
//           width: 100% !important;
//           height: 100% !important;
//           margin: 0 !important;
//           padding: 0 !important;
//           position: relative !important;
//           display: block !important;
//         }

//         /* CRITICAL: Remove all vertical centering */
//         .hero-banner-swiper .swiper-slide {
//           align-items: stretch !important;
//           justify-content: flex-start !important;
//         }

//         /* Force images to start from top and fill container */
//         .hero-banner-swiper .swiper-slide img {
//           object-position: top !important;
//           position: absolute;
//           top: 0;
//           left: 0;
//         }

//         /* Target Next.js image wrapper */
//         .hero-banner-swiper .swiper-slide > div > span {
//           display: block !important;
//           width: 100% !important;
//           height: 100% !important;
//           position: relative !important;
//         }

//         .hero-banner-swiper .swiper-slide > div > span > img {
//           object-fit: contain !important;
//           object-position: top !important;
//         }

//         /* Remove any transform centering */
//         .hero-banner-swiper .swiper-slide {
//           transform: none !important;
//         }

//         .hero-banner-swiper .swiper-slide-active {
//           transform: none !important;
//         }

//         /* Navigation styles */
//         .hero-banner-swiper .swiper-button-next,
//         .hero-banner-swiper .swiper-button-prev {
//           color: white;
//           background: rgba(255, 255, 255, 0.2);
//           width: 50px;
//           height: 50px;
//           borderRadius: 50%;
//           backdrop-filter: blur(10px);
//           transition: all 0.3s ease;
//           margin: 0;
//           top: 50%;
//           transform: translateY(-50%);
//         }

//         .hero-banner-swiper .swiper-button-next:hover,
//         .hero-banner-swiper .swiper-button-prev:hover {
//           background: rgba(255, 255, 255, 0.3);
//           transform: translateY(-50%) scale(1.1);
//         }

//         .hero-banner-swiper .swiper-button-next:after,
//         .hero-banner-swiper .swiper-button-prev:after {
//           font-size: 20px;
//           font-weight: bold;
//         }

//         /* Pagination styles */
//         .hero-banner-swiper .swiper-pagination-bullet {
//           background: white;
//           opacity: 0.5;
//           width: 12px;
//           height: 12px;
//           transition: all 0.3s ease;
//           margin: 0 4px;
//         }

//         .hero-banner-swiper .swiper-pagination-bullet-active {
//           opacity: 1;
//           background: white;
//           transform: scale(1.2);
//         }

//         .hero-banner-swiper .swiper-pagination {
//           bottom: 20px !important;
//           margin: 0;
//           padding: 0;
//         }

//         @media (max-width: 768px) {
//           .hero-banner-swiper .swiper-button-next,
//           .hero-banner-swiper .swiper-button-prev {
//             width: 40px;
//             height: 40px;
//           }

//           .hero-banner-swiper .swiper-button-next:after,
//           .hero-banner-swiper .swiper-button-prev:after {
//             font-size: 16px;
//           }

//           .hero-banner-swiper .swiper-pagination-bullet {
//             width: 8px;
//             height: 8px;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default HeroBanner;

// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const slideImages = [
//   {
//     desktop: "/Assets/heroslider/hero.png",
//     mobile: "/Assets/heroslider/mobile/hero.png",
//   },
//   {
//     desktop: "/Assets/heroslider/about us.png",
//     mobile: "/Assets/heroslider/mobile/about us.png",
//   },
//   {
//     desktop: "/Assets/heroslider/our companies.png",
//     mobile: "/Assets/heroslider/mobile/our companies.png",
//   },
//   {
//     desktop: "/Assets/heroslider/Freight Forwarding.png",
//     mobile: "/Assets/heroslider/mobile/Freight Forwarding.png",
//   },
//   {
//     desktop: "/Assets/heroslider/courier.png",
//     mobile: "/Assets/heroslider/mobile/courier.png",
//   },
//   {
//     desktop: "/Assets/heroslider/Customs Clearing & Forwarding.png",
//     mobile: "/Assets/heroslider/mobile/Customs Clearing & Forwarding.png",
//   },
//   {
//     desktop: "/Assets/heroslider/Indentor & Outsourcing.png",
//     mobile: "/Assets/heroslider/mobile/Indentor & Outsourcing.png",
//   },
//   {
//     desktop: "/Assets/heroslider/import & export.png",
//     mobile: "/Assets/heroslider/mobile/import & export.png",
//   },
//   {
//     desktop: "/Assets/heroslider/transportation.png",
//     mobile: "/Assets/heroslider/mobile/transportation.png",
//   },
//   {
//     desktop: "/Assets/heroslider/client.png",
//     mobile: "/Assets/heroslider/mobile/client.png",
//   },
//   {
//     desktop: "/Assets/heroslider/global partner.png",
//     mobile: "/Assets/heroslider/mobile/global partner.png",
//   },
//   {
//     desktop: "/Assets/heroslider/whychooseus.png",
//     mobile: "/Assets/heroslider/mobile/whychooseus.png",
//   },
// ];

// export default function HeroCarousel() {
//   const [current, setCurrent] = useState(0);

//   const nextSlide = () => {
//     setCurrent((prev) =>
//       prev === slideImages.length - 1 ? 0 : prev + 1
//     );
//   };

//   const prevSlide = () => {
//     setCurrent((prev) =>
//       prev === 0 ? slideImages.length - 1 : prev - 1
//     );
//   };

//   // ⭐ Auto-slide every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       nextSlide();
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="relative w-[97%] mx-auto h-[70vh] overflow-hidden shadow-xl">

//       {/* Crossfade animation layer */}
//       <div className="absolute inset-0 w-full h-full">
//         <AnimatePresence mode="sync">
//           <motion.div
//             key={current}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{
//               duration: 3,   // slower fade
//               ease: "easeInOut",
//             }}
//             className="absolute inset-0 w-full h-full"
//           >
//             <Link href={`/slider/${current}`}>
//               <Image
//                 src={slideImages[current].desktop}
//                 alt="Slide"
//                 fill
//                 priority
//                 className="object-ccontain object-top hidden md:block"
//               />
//             </Link>
//           </motion.div>
//         </AnimatePresence>
//       </div>
//       <div className="absolute inset-0 w-full h-full">
//         <AnimatePresence mode="sync">
//           <motion.div
//             key={current}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{
//               duration: 3,   // slower fade
//               ease: "easeInOut",
//             }}
//             className="absolute inset-0 w-full h-full"
//           >
//             <Link href={`/slider/${current}`}>

//               {/* MOBILE IMAGE */}
//               <Image
//                 src={slideImages[current].mobile}
//                 alt="Slide"
//                 fill
//                 priority
//                 className="object-contain block md:hidden"
//               />

//             </Link>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Navigation Buttons */}
//       <button
//         onClick={prevSlide}
//         className="cursor-pointer absolute top-1/2 -translate-y-1/2 left-4 bg-white/70 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition"
//       >
//         <ChevronLeft size={28} />
//       </button>

//       <button
//         onClick={nextSlide}
//         className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 bg-white/70 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition"
//       >
//         <ChevronRight size={28} />
//       </button>

//       {/* Dots */}
//       <div className="absolute bottom-4 w-full flex justify-center gap-2">
//         {slideImages.map((_, index) => (
//           <div
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
//               current === index ? "bg-white scale-125" : "bg-white/50"
//             }`}
//           ></div>
//         ))}
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect, useRef } from "react";
// import Image from "next/image";
// import Link from "next/link";
// // import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import type { Variants } from "framer-motion";
// import { motion, AnimatePresence } from "motion/react";
// const slideImages = [
//   {
//     desktop: "/Assets/heroslider/hero.png",
//     mobile: "/Assets/heroslider/mobile/hero.png",
//   },
//   {
//     desktop: "/Assets/heroslider/about us.png",
//     mobile: "/Assets/heroslider/mobile/about us.png",
//   },
//   {
//     desktop: "/Assets/heroslider/our companies.png",
//     mobile: "/Assets/heroslider/mobile/our companies.png",
//   },
//   {
//     desktop: "/Assets/heroslider/Freight Forwarding.png",
//     mobile: "/Assets/heroslider/mobile/Freight Forwarding.png",
//   },
//   {
//     desktop: "/Assets/heroslider/courier.png",
//     mobile: "/Assets/heroslider/mobile/courier.png",
//   },
//   {
//     desktop: "/Assets/heroslider/Customs Clearing & Forwarding.png",
//     mobile: "/Assets/heroslider/mobile/Customs Clearing & Forwarding.png",
//   },
//   {
//     desktop: "/Assets/heroslider/Indentor & Outsourcing.png",
//     mobile: "/Assets/heroslider/mobile/Indentor & Outsourcing.png",
//   },
//   {
//     desktop: "/Assets/heroslider/import & export.png",
//     mobile: "/Assets/heroslider/mobile/import & export.png",
//   },
//   {
//     desktop: "/Assets/heroslider/transportation.png",
//     mobile: "/Assets/heroslider/mobile/transportation.png",
//   },
//   {
//     desktop: "/Assets/heroslider/client.png",
//     mobile: "/Assets/heroslider/mobile/client.png",
//   },
//   {
//     desktop: "/Assets/heroslider/global partner.png",
//     mobile: "/Assets/heroslider/mobile/global partner.png",
//   },
//   {
//     desktop: "/Assets/heroslider/whychooseus.png",
//     mobile: "/Assets/heroslider/mobile/whychooseus.png",
//   },
// ];

// export default function HeroCarousel() {
//   const [current, setCurrent] = useState(0);
//   const [isHovered, setIsHovered] = useState(false);
//   const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const nextSlide = () => {
//     setCurrent((prev) => (prev === slideImages.length - 1 ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     setCurrent((prev) => (prev === 0 ? slideImages.length - 1 : prev - 1));
//   };

//   // ✅ Auto-slide with pause on hover
//   useEffect(() => {
//   if (isHovered) return;

//   timerRef.current = setTimeout(() => {
//     nextSlide();
//   }, 5000);

//   return () => {
//     if (timerRef.current) clearTimeout(timerRef.current);
//   };
// }, [current, isHovered]);



//   // ✅ Ken Burns Zoom animation (subtle zoom in)
//   const zoomVariants: Variants = {
//   initial: { scale: 1 },
//   animate: {
//     scale: 1.08,
//     transition: {
//       duration: 6,
//       ease: [0.42, 0, 0.58, 1], // ✅ easeInOut
//     },
//   },
// };

// const fadeVariants = {
//   initial: { opacity: 0 },
//   animate: {
//     opacity: 1,
//     transition: { duration: 1.2, easing: [0.42, 0, 0.58, 1] },
//   },
//   exit: {
//     opacity: 0,
//     transition: { duration: 1.6, easing: [0.42, 0, 0.58, 1] },
//   },
// };


//   return (
//     <div
//       className="relative w-[97%] mx-auto h-[70vh] overflow-hidden shadow-xl"
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {/* ✅ Desktop */}
//       <div className="absolute inset-0 hidden md:block">
//         <AnimatePresence mode="sync">
//           <motion.div
//             key={`desktop-${current}`}
//             variants={fadeVariants}
//             initial="initial"
//             animate="animate"
//             exit="exit"
//             className="absolute inset-0"
//           >
//             <Link href={`/slider/${current}`} className="block w-full h-full">
//               {/* zoom wrapper */}
//               <motion.div
//                 variants={zoomVariants}
//                 initial="initial"
//                 animate="animate"
//                 className="absolute inset-0"
//               >
//                 <Image
//                   src={slideImages[current].desktop}
//                   alt="Slide"
//                   fill
//                   priority
//                   className="object-cover object-top"
//                 />
//               </motion.div>
//             </Link>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* ✅ Mobile */}
//       <div className="absolute inset-0 block md:hidden">
//         <AnimatePresence mode="sync">
//           <motion.div
//             key={`mobile-${current}`}
//             variants={fadeVariants}
//             initial="initial"
//             animate="animate"
//             exit="exit"
//             className="absolute inset-0"
//           >
//             <Link href={`/slider/${current}`} className="block w-full h-full">
//               <motion.div
//                 variants={zoomVariants}
//                 initial="initial"
//                 animate="animate"
//                 className="absolute inset-0"
//               >
//                 <Image
//                   src={slideImages[current].mobile}
//                   alt="Slide"
//                   fill
//                   priority
//                   className="object-cover"
//                 />
//               </motion.div>
//             </Link>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Navigation Buttons */}
//       <button
//         onClick={prevSlide}
//         className="cursor-pointer absolute top-1/2 -translate-y-1/2 left-4 bg-white/70 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition z-20"
//       >
//         <ChevronLeft size={28} />
//       </button>

//       <button
//         onClick={nextSlide}
//         className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 bg-white/70 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition z-20"
//       >
//         <ChevronRight size={28} />
//       </button>

//       {/* Dots */}
//       <div className="absolute bottom-4 w-full flex justify-center gap-2 z-20">
//         {slideImages.map((_, index) => (
//           <div
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
//               current === index ? "bg-white scale-125" : "bg-white/50"
//             }`}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const slideImages = [
  { desktop: "/Assets/heroslider/hero.png", mobile: "/Assets/heroslider/mobile/hero.png" },
  { desktop: "/Assets/heroslider/about us.png", mobile: "/Assets/heroslider/mobile/about us.png" },
  { desktop: "/Assets/heroslider/our companies.png", mobile: "/Assets/heroslider/mobile/our companies.png" },
  { desktop: "/Assets/heroslider/Freight Forwarding.png", mobile: "/Assets/heroslider/mobile/Freight Forwarding.png" },
  { desktop: "/Assets/heroslider/courier.png", mobile: "/Assets/heroslider/mobile/courier.png" },
  { desktop: "/Assets/heroslider/Customs Clearing & Forwarding.png", mobile: "/Assets/heroslider/mobile/Customs Clearing & Forwarding.png" },
  { desktop: "/Assets/heroslider/Indentor & Outsourcing.png", mobile: "/Assets/heroslider/mobile/Indentor & Outsourcing.png" },
  { desktop: "/Assets/heroslider/import & export.png", mobile: "/Assets/heroslider/mobile/import & export.png" },
  { desktop: "/Assets/heroslider/transportation.png", mobile: "/Assets/heroslider/mobile/transportation.png" },
  { desktop: "/Assets/heroslider/client.png", mobile: "/Assets/heroslider/mobile/client.png" },
  { desktop: "/Assets/heroslider/global partner.png", mobile: "/Assets/heroslider/mobile/global partner.png" },
  { desktop: "/Assets/heroslider/whychooseus.png", mobile: "/Assets/heroslider/mobile/whychooseus.png" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slideImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slideImages.length - 1 : prev - 1));
  };

  // ✅ Auto-slide (pause on hover)
  useEffect(() => {
    if (isHovered) return;

    timerRef.current = setTimeout(() => {
      nextSlide();
    }, 5000);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [current, isHovered]);

  // ✅ Better hover handlers: instantly pause/resume
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // ✅ Ken Burns zoom (motion/react uses "easing")
  const zoomVariants = {
    initial: { scale: 1 },
    animate: {
      scale: 1.08,
      transition: {
        duration: 6,
        easing: [0.42, 0, 0.58, 1], // easeInOut
      },
    },
  };

  // ✅ Crossfade (no white flash)
  const fadeVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: 1.2, easing: [0.42, 0, 0.58, 1] },
    },
    exit: {
      opacity: 0,
      transition: { duration: 1.6, easing: [0.42, 0, 0.58, 1] },
    },
  };

  return (
    <div
      className="relative w-[97%] mx-auto h-[70vh] overflow-hidden shadow-xl"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* ✅ Desktop */}
      <div className="absolute inset-0 hidden md:block">
        <AnimatePresence mode="sync">
          <motion.div
            key={`desktop-${current}`}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <Link href={`/slider/${current}`} className="block w-full h-full">
              <motion.div
                variants={zoomVariants}
                initial="initial"
                animate="animate"
                className="absolute inset-0"
              >
                <Image
                  src={slideImages[current].desktop}
                  alt="Slide"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </motion.div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ✅ Mobile */}
      <div className="absolute inset-0 block md:hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={`mobile-${current}`}
            variants={fadeVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <Link href={`/slider/${current}`} className="block w-full h-full">
              <motion.div
                variants={zoomVariants}
                initial="initial"
                animate="animate"
                className="absolute inset-0"
              >
                <Image
                  src={slideImages[current].mobile}
                  alt="Slide"
                  fill
                  priority
                  className="object-cover"
                />
              </motion.div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="cursor-pointer absolute top-1/2 -translate-y-1/2 left-4 bg-white/70 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="cursor-pointer absolute top-1/2 -translate-y-1/2 right-4 bg-white/70 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-white transition z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2 z-20">
        {slideImages.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full cursor-pointer transition-all ${
              current === index ? "bg-white scale-125" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            role="button"
          />
        ))}
      </div>
    </div>
  );
}
