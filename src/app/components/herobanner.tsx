// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay, Navigation, Pagination } from 'swiper/modules';
// import Image from 'next/image';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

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
//           pauseOnMouseEnter: true 
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper h-full w-full"
//       >
//         {/* Slide 1 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/1.png"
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
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/2.png"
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
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/3.png"
//               alt="Hero Banner 3"
//               fill
//               className="object-contain"
//             />
//             {/* <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
//             <div className="absolute inset-0 flex items-center justify-end text-white px-8 lg:px-20">
//               <div className="max-w-2xl text-right">
//                 <h2 className="text-4xl lg:text-6xl font-bold mb-6">
//                   Excellence in Action
//                 </h2>
//                 <p className="text-lg lg:text-xl mb-8 opacity-90">
//                   Delivering outstanding results with passion and dedication
//                 </p>
//                 <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition">
//                   View Portfolio
//                 </button>
//               </div>
//             </div> */}
//           </div>
//         </SwiperSlide>

//         {/* Slide 4 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/4.png"
//               alt="Hero Banner 4"
//               fill
//               className="object-contain"
//             />
//             {/* <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
//             <div className="absolute bottom-20 left-0 right-0 text-center text-white px-4">
//               <div className="max-w-3xl mx-auto">
//                 <h2 className="text-4xl lg:text-6xl font-bold mb-6">
//                   Future Forward
//                 </h2>
//                 <p className="text-xl lg:text-2xl mb-8">
//                   Building tomorrow&apos;s solutions today
//                 </p>
//                 <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-transform hover:scale-105">
//                   Join Our Journey
//                 </button>
//               </div>
//             </div> */}
//           </div>
//         </SwiperSlide>

//         {/* Slide 5 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/5.png"
//               alt="Hero Banner 5"
//               fill
//               className="object-contain"
//             />
//             {/* <div className="absolute inset-0 bg-blue-900/40"></div>
//             <div className="absolute inset-0 flex items-center justify-center text-white text-center px-4">
//               <div className="max-w-3xl">
//                 <h2 className="text-4xl lg:text-6xl font-bold mb-6">
//                   Quality & Precision
//                 </h2>
//                 <p className="text-lg lg:text-2xl mb-8">
//                   Where every detail matters and excellence is standard
//                 </p>
//                 <div className="flex justify-center gap-4">
//                   <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
//                     Our Process
//                   </button>
//                   <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition">
//                     Contact Us
//                   </button>
//                 </div>
//               </div>
//             </div> */}
//           </div>
//         </SwiperSlide>

//         {/* Slide 6 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/6.png"
//               alt="Hero Banner 6"
//               fill
//               className="object-contain"
//             />
//             {/* <div className="absolute inset-0 bg-purple-900/30"></div>
//             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white w-full px-4">
//               <h2 className="text-4xl lg:text-6xl font-bold mb-6">
//                 Global Reach
//               </h2>
//               <p className="text-xl lg:text-2xl mb-8">
//                 Connecting worlds, bridging distances
//               </p>
//               <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold transition">
//                 Explore Worldwide
//               </button>
//             </div> */}
//           </div>
//         </SwiperSlide>

//         {/* Slide 7 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/7.png"
//               alt="Hero Banner 7"
//               fill
//               className="object-contain"
//             />
//             {/* <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-blue-900/30"></div>
//             <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
//               <h2 className="text-4xl lg:text-6xl font-bold mb-6">
//                 Your Success Partner
//               </h2>
//               <p className="text-xl lg:text-2xl mb-4 max-w-2xl">
//                 Committed to your growth and achievement
//               </p>
//               <p className="text-lg mb-8 opacity-90">
//                 Let&apos;s build something extraordinary together
//               </p>
//               <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
//                 Start Partnership
//               </button>
//             </div> */}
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





// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay, Navigation, Pagination } from 'swiper/modules';
// import Image from 'next/image';
// import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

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
//           pauseOnMouseEnter: true 
//         }}
//         pagination={{
//           clickable: true,
//           dynamicBullets: true
//         }}
//         navigation={true}
//         loop={true}
//         speed={1000}
//         className="hero-banner-swiper h-full w-full"
//       >
//         {/* Slide 1 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/1.png"
//               alt="Hero Banner 1"
//               fill
//               className="object-contain"
//               priority
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 2 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/2.png"
//               alt="Hero Banner 2"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 3 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/3.png"
//               alt="Hero Banner 3"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 4 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/4.png"
//               alt="Hero Banner 4"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 5 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/5.png"
//               alt="Hero Banner 5"
//               fill
//               className="object-contain"
//             />
//           </div>
//         </SwiperSlide>

//         {/* Slide 6 */}
//         <SwiperSlide>
//           <div className="relative w-full h-full">
//             <Image
//               src="/Assets/founder slide/6.png"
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
//               src="/Assets/founder slide/7.png"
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






















import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const HeroBanner = () => {
  const slides = [
    { 
      desktop: "/Assets/founder slide/1.png", 
      mobile: "/Assets/founder slide/mobile/1.png",
      alt: "Hero Banner 1" 
    },
    { 
      desktop: "/Assets/founder slide/2.png", 
      mobile: "/Assets/founder slide/mobile/2.png",
      alt: "Hero Banner 2" 
    },
    { 
      desktop: "/Assets/founder slide/3.png", 
      mobile: "/Assets/founder slide/mobile/3.png",
      alt: "Hero Banner 3" 
    },
    { 
      desktop: "/Assets/founder slide/4.png", 
      mobile: "/Assets/founder slide/mobile/4.png",
      alt: "Hero Banner 4" 
    },
    { 
      desktop: "/Assets/founder slide/5.png", 
      mobile: "/Assets/founder slide/mobile/5.png",
      alt: "Hero Banner 5" 
    },
    { 
      desktop: "/Assets/founder slide/6.png", 
      mobile: "/Assets/founder slide/mobile/6.png",
      alt: "Hero Banner 6" 
    },
    { 
      desktop: "/Assets/founder slide/7.png", 
      mobile: "/Assets/founder slide/mobile/7.png",
      alt: "Hero Banner 7" 
    },
  ];

  return (
    <section className="w-full relative pt-50">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ 
          delay: 4000, 
          disableOnInteraction: false,
          pauseOnMouseEnter: true 
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true
        }}
        navigation={true}
        loop={true}
        speed={1000}
        className="hero-banner-swiper w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            {/* Desktop Image */}
            <div className="relative w-full hidden md:block">
              <Image
                src={slide.desktop}
                alt={slide.alt}
                width={1920}
                height={1080}
                className="w-full h-auto object-contain"
                priority={index === 0}
                sizes="100vw"
              />
            </div>
            
            {/* Mobile Image */}
            <div className="relative w-full md:hidden">
              <Image
                src={slide.mobile}
                alt={slide.alt}
                width={768}
                height={1024}
                className="w-full h-auto object-contain"
                priority={index === 0}
                sizes="100vw"
              />
            </div>
            
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom styles for Swiper */}
      <style jsx global>{`
        .hero-banner-swiper {
          position: relative;
        }
        
        .hero-banner-swiper .swiper-wrapper {
          align-items: flex-start;
        }
        
        .hero-banner-swiper .swiper-slide {
          height: auto !important;
          display: flex;
          flex-direction: column;
        }
        
        .hero-banner-swiper .swiper-button-next,
        .hero-banner-swiper .swiper-button-prev {
          color: white;
          background: rgba(255, 255, 255, 0.2);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
        }
        
        .hero-banner-swiper .swiper-button-next:hover,
        .hero-banner-swiper .swiper-button-prev:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }
        
        .hero-banner-swiper .swiper-button-next:after,
        .hero-banner-swiper .swiper-button-prev:after {
          font-size: 20px;
          font-weight: bold;
        }
        
        .hero-banner-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
          width: 12px;
          height: 12px;
          transition: all 0.3s ease;
        }
        
        .hero-banner-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
          transform: scale(1.2);
        }
        
        .hero-banner-swiper .swiper-pagination {
          bottom: 20px !important;
        }
        
        /* Ensure images maintain their aspect ratio */
        .hero-banner-swiper img {
          display: block;
          max-width: 100%;
          height: auto;
        }
        
        /* Mobile Responsive Styles */
        @media (max-width: 768px) {
          .hero-banner-swiper .swiper-button-next,
          .hero-banner-swiper .swiper-button-prev {
            width: 40px;
            height: 40px;
          }
          
          .hero-banner-swiper .swiper-button-next:after,
          .hero-banner-swiper .swiper-button-prev:after {
            font-size: 16px;
          }
          
          .hero-banner-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroBanner;







